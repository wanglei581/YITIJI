import { test, expect } from '@playwright/test'
import type { AuditLogRecord } from '@ai-job-print/shared'
import { open, serve, envelope, expectLocation, uncaughtPageErrors } from './helpers'

// 复用现有 http 构建与鉴权旁路；测试夹具不改产品 mock 或业务数据。
test.use({ viewport: { width: 1440, height: 900 }, locale: 'en-US' })
const actorId = 'cmumb2kp40000m7yb1l6p0ssy'
const record: AuditLogRecord = {
  id: 'audit_fixture_123456', actorId, actorRole: 'admin', action: 'admin.user.detail.view',
  targetType: 'EndUser', targetId: 'cmu_target_654321', ipAddress: '::ffff:127.0.0.1',
  requestId: 'request-id-with-a-long-value', userAgent: 'browser-fixture-with-a-long-value',
  createdAt: '2026-09-30T04:00:00Z',
  payloadJson: JSON.stringify({ reason: '核对账号', nested: [{ password: 'plain-secret', phone: '13912345678', email: 'test@example.com', token: 'plain-token' }], unknown_key: '保留未知值', second_unknown: '第二个未知值', cacheKey: '缓存原值', apiKey: 'api-key-secret', embedded: JSON.stringify({ password: 'embedded-secret', hotel: '可见酒店' }), url: 'https://example.com/file?Signature=url-secret', sections: ['summary', 'stats', 'recent_activity'] }),
}

async function setup(page: import('@playwright/test').Page, items = [record], path = '/audit', total = items.length) {
  const requests: URL[] = []
  await serve(page, () => envelope({}))
  await page.context().route('**/admin/audit-logs*', (route) => {
    requests.push(new URL(route.request().url()))
    return route.fulfill({
      status: 200, contentType: 'application/json',
      body: JSON.stringify({ success: true, data: { items, total, limit: 20, offset: 0 } }),
    })
  })
  await open(page, path)
  await expect(page.locator('tbody tr')).toHaveCount(items.length)
  return requests
}

/** 一次审计请求带了哪些参数。 */
const paramsOf = (url: URL | undefined) => Object.fromEntries(url?.searchParams ?? [])

test.afterEach(async ({ page }) => {
  expect(uncaughtPageErrors(page)).toEqual([])
})

test('六列中文列表、尾号与悬停原值；长字段与递归脱敏在详情', async ({ page }) => {
  await setup(page)
  const table = page.locator('table')
  await expect(table.locator('th')).toHaveText(['时间', '操作人', '角色', '动作', '目标对象', '终端 IP'])
  await expect(table).toContainText('管理员 · 尾号 6p0ssy')
  await expect(table).toContainText('用户 · 尾号 654321')
  await expect(table).toContainText('查看用户详情')
  await expect(table).toContainText('127.0.0.1')
  await expect(table).not.toContainText(/admin\.user\.detail\.view|::ffff:|cmumb2kp40000m7yb1l6p0ssy|request-id-with-a-long-value/)
  await expect(table.getByRole('button', { name: '查看审计详情：管理员 · 尾号 6p0ssy' })).toHaveAttribute('title', actorId)
  await expect(table.getByRole('button', { name: '查看审计详情：127.0.0.1' })).toHaveAttribute('title', '::ffff:127.0.0.1')
  await table.getByRole('button', { name: '查看审计详情：查看用户详情' }).click()
  const drawer = page.getByRole('dialog', { name: '审计日志详情' })
  await expect(drawer).toContainText('request-id-with-a-long-value')
  await expect(drawer).toContainText('browser-fixture-with-a-long-value')
  await expect(drawer).toContainText('原因')
  await expect(drawer).toContainText('核对账号')
  await expect(drawer).toContainText('unknown_key')
  await expect(drawer.locator('dt').filter({ hasText: 'unknown_key' })).toHaveText('未登记字段 · unknown_key')
  await expect(drawer.locator('dt').filter({ hasText: 'second_unknown' })).toHaveText('未登记字段 · second_unknown')
  await expect(drawer).toContainText('第二个未知值')
  await expect(drawer).toContainText('保留未知值')
  await expect(drawer).toContainText('cacheKey')
  await expect(drawer).toContainText('缓存原值')
  await expect(drawer).toContainText('可见酒店')
  await expect(drawer).toContainText('概要')
  await expect(drawer).toContainText('统计')
  await expect(drawer).toContainText('最近动态')
  await expect(drawer.getByText('浏览器标识', { exact: true })).toHaveAttribute('title', 'User-Agent')
  await expect(drawer.getByText('已隐藏', { exact: true })).toHaveCount(6)
  await expect(drawer).not.toContainText(/plain-secret|13912345678|test@example\.com|plain-token|api-key-secret|embedded-secret|url-secret/)
  await page.keyboard.press('Escape')
  await expect(drawer).toHaveCount(0)
  const width = await table.evaluate((el) => ({ scroll: el.parentElement!.scrollWidth, client: el.parentElement!.clientWidth }))
  expect(width.scroll).toBeLessThanOrEqual(width.client)
  await expect(page.locator('[lang="zh-CN"]').first()).toBeVisible()
  await expect(page.getByText('起始时间（年/月/日 时:分，北京时间）')).toBeVisible()
})

for (const payloadJson of ['{"password":"bad-secret"', '{"unknown":"unrecognized-secret"', '["private-raw"']) {
  test(`坏 JSON 不显示原文：${payloadJson}`, async ({ page }) => {
    await setup(page, [{ ...record, payloadJson }])
    await page.locator('tbody tr').getByRole('button', { name: '查看审计详情：查看用户详情' }).click()
    const drawer = page.getByRole('dialog', { name: '审计日志详情' })
    await expect(drawer).toContainText(`详情无法解析（原始记录约 ${payloadJson.length} 个字符，需要时请联系技术人员从服务器查看）`)
    await expect(drawer.locator('details, summary, pre')).toHaveCount(0)
    await expect(drawer).not.toContainText(payloadJson)
    await expect(drawer).not.toContainText(/bad-secret|unrecognized-secret|private-raw|敏感内容已隐藏/)
  })
}

test('表格划选文字不打开详情，清除选区后行点击正常打开', async ({ page }) => {
  await setup(page)
  const cell = page.locator('tbody tr td').nth(2)
  await cell.evaluate((el) => {
    const range = document.createRange()
    range.selectNodeContents(el)
    window.getSelection()?.removeAllRanges()
    window.getSelection()?.addRange(range)
  })
  await cell.getByRole('button').dispatchEvent('click')
  await expect(page.getByRole('dialog', { name: '审计日志详情' })).toHaveCount(0)
  await page.evaluate(() => window.getSelection()?.removeAllRanges())
  await cell.click()
  await expect(page.getByRole('dialog', { name: '审计日志详情' })).toBeVisible()
})

test('筛选栏有操作人、对象和自填动作名；下拉里有「谁看过什么」三项，页面不露内部名', async ({ page }) => {
  await setup(page)
  const form = page.locator('form[lang="zh-CN"]')
  for (const label of ['自己填动作名', '操作人编号', '对象类型', '对象编号']) await expect(form.locator('label', { hasText: label }).first()).toBeVisible()
  await expect(form.getByRole('button', { name: '查询', exact: true })).toBeVisible()
  const actions = page.locator('select[name="action"] option')
  for (const label of ['全部动作', '查看用户详情', '访问文件', '管理员访问文件', '查看反馈联系手机']) await expect(actions.filter({ hasText: new RegExp(`^${label}$`) })).toHaveCount(1)
  const targets = page.locator('select[name="targetType"] option')
  await expect(targets.first()).toHaveText('全部对象类型')
  for (const label of ['文件', '用户', '用户反馈']) await expect(targets.filter({ hasText: new RegExp(`^${label}$`) })).toHaveCount(1)
  await expect(form).not.toContainText(/file\.get_signed_url|file\.admin_access|feedback\.contact_phone_revealed|FeedbackTicket|EndUser|print_task/)
})

test('按操作人、对象类型、对象编号和自填动作名查询：请求参数对，地址栏同步，刷新后条件与请求都在', async ({ page }) => {
  const requests = await setup(page)
  await page.locator('input[name="actorId"]').fill(' admin-full-id-0001 ')
  await page.locator('select[name="targetType"]').selectOption('file')
  // 下拉一改就生效，文字框里已经填的一起带上。
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ actorId: 'admin-full-id-0001', targetType: 'file', limit: '20', offset: '0' })
  // 文字框里填的内容不会立刻去查，点「查询」才生效。
  const countBeforeTyping = requests.length
  await page.locator('input[name="targetId"]').fill('file-full-id-0002')
  await page.locator('input[name="customAction"]').fill('file.get_signed_url')
  await page.waitForTimeout(300)
  expect(requests.length).toBe(countBeforeTyping)
  await page.getByRole('button', { name: '查询', exact: true }).click()
  const expected = { action: 'file.get_signed_url', actorId: 'admin-full-id-0001', targetType: 'file', targetId: 'file-full-id-0002' }
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ ...expected, limit: '20', offset: '0' })
  await expectLocation(page, '/audit', expected)
  await expect(page.locator('select[name="action"]')).toHaveValue('file.get_signed_url')
  await expect(page.locator('input[name="customAction"]')).toHaveValue('')

  const countBeforeReload = requests.length
  await page.reload()
  await expect(page.locator('tbody tr')).toHaveCount(1)
  expect(requests.length).toBeGreaterThan(countBeforeReload)
  expect(paramsOf(requests.at(-1))).toEqual({ ...expected, limit: '20', offset: '0' })
  await expect(page.locator('input[name="actorId"]')).toHaveValue('admin-full-id-0001')
  await expect(page.locator('select[name="targetType"]')).toHaveValue('file')
  await expect(page.locator('input[name="targetId"]')).toHaveValue('file-full-id-0002')
  await expect(page.locator('select[name="action"]')).toHaveValue('file.get_signed_url')
})

test('自己填的动作名优先于下拉；选下拉会清掉自己填的；时间按北京时间转成 ISO；清除筛选后地址栏干净', async ({ page }) => {
  const requests = await setup(page)
  await page.locator('select[name="action"]').selectOption('file.admin_access')
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ action: 'file.admin_access', limit: '20', offset: '0' })
  await page.locator('input[name="startAt"]').fill('2026-11-29T09:30')
  await page.locator('input[name="endAt"]').fill('2026-11-29T18:00')
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({
    action: 'file.admin_access', startAt: '2026-11-29T01:30:00.000Z', endAt: '2026-11-29T10:00:00.000Z', limit: '20', offset: '0',
  })
  await page.locator('input[name="customAction"]').fill('some.other_action')
  await page.getByRole('button', { name: '查询', exact: true }).click()
  await expect.poll(() => paramsOf(requests.at(-1)).action).toBe('some.other_action')
  await expectLocation(page, '/audit', { action: 'some.other_action', startAt: '2026-11-29T09:30', endAt: '2026-11-29T18:00' })
  await expect(page.locator('select[name="action"]')).toHaveValue('')
  await expect(page.locator('input[name="customAction"]')).toHaveValue('some.other_action')
  await page.locator('select[name="action"]').selectOption('file.get_signed_url')
  await expect.poll(() => paramsOf(requests.at(-1)).action).toBe('file.get_signed_url')
  await expect(page.locator('input[name="customAction"]')).toHaveValue('')
  await page.getByRole('button', { name: '清除筛选' }).click()
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ limit: '20', offset: '0' })
  await expectLocation(page, '/audit')
  await expect(page.getByRole('button', { name: '清除筛选' })).toHaveCount(0)
})

test('地址里直接带条件进来：输入框与请求一致，列表外的动作进「自己填」框，格式不对的时间当没填', async ({ page }) => {
  const requests = await setup(page, [record], '/audit?actorId=a-1&targetType=file&targetId=f-1&action=custom.thing&startAt=bad-time&pageSize=50')
  expect(paramsOf(requests.at(0))).toEqual({ action: 'custom.thing', actorId: 'a-1', targetType: 'file', targetId: 'f-1', limit: '50', offset: '0' })
  await expect(page.locator('input[name="actorId"]')).toHaveValue('a-1')
  await expect(page.locator('select[name="targetType"]')).toHaveValue('file')
  await expect(page.locator('input[name="targetId"]')).toHaveValue('f-1')
  await expect(page.locator('input[name="customAction"]')).toHaveValue('custom.thing')
  await expect(page.locator('select[name="action"]')).toHaveValue('')
  await expect(page.locator('input[name="startAt"]')).toHaveValue('')
})

test('地址里带了列表外的对象类型：下拉补一项显示「其他对象」，请求照样按它筛', async ({ page }) => {
  const requests = await setup(page, [record], '/audit?targetType=some_new_type')
  await expect(page.locator('select[name="targetType"]')).toHaveValue('some_new_type')
  await expect(page.locator('select[name="targetType"] option:checked')).toHaveText('其他对象')
  expect(paramsOf(requests.at(0))).toEqual({ targetType: 'some_new_type', limit: '20', offset: '0' })
})

test('翻页后筛选条件还在；换了筛选回到第一页，每页条数保留', async ({ page }) => {
  const requests = await setup(page, [record], '/audit?actorId=a-1&pageSize=10', 45)
  await page.getByRole('button', { name: '下一页' }).click()
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ actorId: 'a-1', limit: '10', offset: '10' })
  await expectLocation(page, '/audit', { actorId: 'a-1', pageSize: '10', page: '2' })
  await page.locator('select[name="targetType"]').selectOption('file')
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ actorId: 'a-1', targetType: 'file', limit: '10', offset: '0' })
  await expectLocation(page, '/audit', { actorId: 'a-1', targetType: 'file', pageSize: '10' })
})

test('详情里点「按此操作人筛选」「按此对象筛选」，把完整编号带进筛选；详情文字里不露完整编号', async ({ page }) => {
  const requests = await setup(page)
  const open = () => page.locator('tbody tr').getByRole('button', { name: '查看审计详情：查看用户详情' }).click()
  const drawer = page.getByRole('dialog', { name: '审计日志详情' })
  await expect(page.getByText('列表里的编号只显示尾号')).toBeVisible()
  await open()
  await expect(drawer).not.toContainText(actorId)
  await expect(drawer).not.toContainText('cmu_target_654321')
  await drawer.getByRole('button', { name: '按此操作人筛选' }).click()
  await expect(drawer).toHaveCount(0)
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ actorId, limit: '20', offset: '0' })
  await expect(page.locator('input[name="actorId"]')).toHaveValue(actorId)
  await open()
  await drawer.getByRole('button', { name: '按此对象筛选' }).click()
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ actorId, targetType: 'EndUser', targetId: 'cmu_target_654321', limit: '20', offset: '0' })
  await expectLocation(page, '/audit', { actorId, targetType: 'EndUser', targetId: 'cmu_target_654321' })
  await expect(page.locator('select[name="targetType"] option:checked')).toHaveText('用户')
  await expect(page.locator('input[name="targetId"]')).toHaveValue('cmu_target_654321')
})

test('前进后退：地址栏回到旧条件，输入框和请求跟着回去', async ({ page }) => {
  const requests = await setup(page)
  const actor = page.locator('input[name="actorId"]')
  await actor.fill('actor-a')
  await page.getByRole('button', { name: '查询', exact: true }).click()
  await expect.poll(() => paramsOf(requests.at(-1)).actorId).toBe('actor-a')
  await actor.fill('actor-b')
  await page.getByRole('button', { name: '查询', exact: true }).click()
  await expect.poll(() => paramsOf(requests.at(-1)).actorId).toBe('actor-b')
  await page.goBack()
  await expectLocation(page, '/audit', { actorId: 'actor-a' })
  await expect(actor).toHaveValue('actor-a')
  await expect.poll(() => paramsOf(requests.at(-1)).actorId).toBe('actor-a')
  await page.goBack()
  await expectLocation(page, '/audit')
  await expect(actor).toHaveValue('')
  await expect.poll(() => paramsOf(requests.at(-1))).toEqual({ limit: '20', offset: '0' })
})

test('条件改得快时，慢回来的旧结果不会盖掉新结果', async ({ page }) => {
  await setup(page)
  const stale = { ...record, id: 'audit_stale_654321', actorRole: 'partner' }
  await page.context().route('**/admin/audit-logs*', async (route) => {
    const slow = new URL(route.request().url()).searchParams.get('actorId') === 'slow-actor'
    if (slow) await new Promise((resolve) => setTimeout(resolve, 1200))
    const items = slow ? [stale] : [record]
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ success: true, data: { items, total: items.length, limit: 20, offset: 0 } }) })
  })
  await page.locator('input[name="actorId"]').fill('slow-actor')
  await page.getByRole('button', { name: '查询', exact: true }).click()
  // 旧条件的请求还在路上，马上清掉条件。
  await page.getByRole('button', { name: '清除筛选' }).click()
  await expect(page.locator('tbody')).toContainText('管理员 · 尾号 6p0ssy')
  await page.waitForTimeout(1800)
  await expect(page.locator('tbody')).toContainText('管理员 · 尾号 6p0ssy')
  await expect(page.locator('tbody')).not.toContainText('合作机构')
})
