import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Card, ConsoleTable } from '@ai-job-print/ui'
import { RefreshCwIcon } from 'lucide-react'
import { Page } from '../Page'
import { useTableState } from '../components/DataTable'
import { getAuditLogs, type AuditLogRecord } from '../../services/api/audit'
import { auditColumns } from './auditColumns'
import { AuditDetailDrawer } from './AuditDetailDrawer'
import { getAuditActionLabel } from '../../lib/auditActionLabels'
import { API_MODE } from '../../services/api/client'
import {
  AUDIT_ACTION_FILTERS, EMPTY_AUDIT_FILTERS, auditFiltersKey, auditTargetTypeOptions, buildAuditQuery,
  hasAuditFilters, parseAuditFilters, withAuditFilters, type AuditFilterValues,
} from './auditFilters'

const CONTROL = 'h-9 w-full min-w-0 rounded-lg border border-neutral-200 bg-surface px-2 text-sm text-neutral-700 focus:border-primary-300 focus:outline-none'
const FIELD = 'flex min-w-0 flex-col gap-1 text-xs text-neutral-500'

export default function AuditPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { page, pageSize, setPage, setPageSize } = useTableState(20)
  const [selected, setSelected] = useState<AuditLogRecord | null>(null)

  // 筛选条件以地址栏为准：刷新、前进后退、转发链接都不丢。
  // 文字框里还没点「查询」的内容只留在 draft；地址栏里的条件一变（含清除、前进后退），draft 跟着重置。
  const filters = useMemo(() => parseAuditFilters(searchParams), [searchParams])
  const filtersKey = auditFiltersKey(filters)
  const [draft, setDraft] = useState<AuditFilterValues>(filters)
  const [draftKey, setDraftKey] = useState(filtersKey)
  if (draftKey !== filtersKey) {
    setDraftKey(filtersKey)
    setDraft(filters)
  }

  const [items, setItems] = useState<AuditLogRecord[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const query = useMemo(() => buildAuditQuery(filters, page, pageSize), [filters, page, pageSize])
  const requestSeq = useRef(0)
  const load = useCallback(() => {
    // 条件改得快时，只认最后一次请求的结果，免得旧结果盖掉新结果。
    const seq = ++requestSeq.current
    setLoading(true)
    setError(false)
    getAuditLogs(query)
      .then((res) => {
        if (seq !== requestSeq.current) return
        setItems(res.items)
        setTotal(res.total)
      })
      .catch(() => { if (seq === requestSeq.current) setError(true) })
      .finally(() => { if (seq === requestSeq.current) setLoading(false) })
  }, [query])

  useEffect(() => { load() }, [load])

  // 下拉和时间一改就生效（沿用原来的做法），并把文字框里已填的一起带上；回到第一页。
  const apply = (patch: Partial<AuditFilterValues>) => {
    const next = { ...draft, ...patch }
    setDraft(next)
    setSearchParams(withAuditFilters(searchParams, next))
  }
  const edit = (patch: Partial<AuditFilterValues>) => setDraft({ ...draft, ...patch })
  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next = withAuditFilters(searchParams, draft)
    // 条件和页码都没变时，「查询」就是再查一次。
    if (next.toString() === searchParams.toString()) load()
    else setSearchParams(next)
  }
  const resetFilters = () => apply(EMPTY_AUDIT_FILTERS)

  return (
    <Page
      title="日志审计"
      subtitle={`管理员与合作机构操作日志、系统事件${API_MODE !== 'http' ? '（当前为 mock 演示数据）' : ''}`}
      actions={
        <button
          onClick={load}
          className="flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-surface px-3 py-1.5 text-xs text-neutral-600 hover:bg-neutral-50"
        >
          <RefreshCwIcon className="h-3.5 w-3.5" />刷新
        </button>
      }
    >
      {/* 筛选栏 */}
      <form lang="zh-CN" onSubmit={submit} className="mb-4 grid min-w-0 grid-cols-1 gap-3 sm:flex sm:flex-wrap sm:items-end">
        <label className={FIELD}>
          动作
          <select
            name="action"
            value={draft.action}
            onChange={(e) => apply({ action: e.target.value, customAction: '' })}
            className={`${CONTROL} sm:w-44`}
          >
            {AUDIT_ACTION_FILTERS.map((value) => <option key={value} value={value}>{value ? getAuditActionLabel(value) : '全部动作'}</option>)}
          </select>
        </label>
        <label className={FIELD}>
          自己填动作名
          <input
            type="text" name="customAction" maxLength={120} autoComplete="off" spellCheck={false}
            value={draft.customAction}
            onChange={(e) => edit({ customAction: e.target.value })}
            placeholder="填了就以它为准"
            className={`${CONTROL} sm:w-44`}
          />
        </label>
        <label className={FIELD}>
          操作人编号
          <input
            type="text" name="actorId" maxLength={120} autoComplete="off" spellCheck={false}
            value={draft.actorId}
            onChange={(e) => edit({ actorId: e.target.value })}
            placeholder="完整编号，不是尾号"
            className={`${CONTROL} sm:w-48`}
          />
        </label>
        <label className={FIELD}>
          对象类型
          <select
            name="targetType"
            value={draft.targetType}
            onChange={(e) => apply({ targetType: e.target.value })}
            className={`${CONTROL} sm:w-36`}
          >
            <option value="">全部对象类型</option>
            {auditTargetTypeOptions(draft.targetType).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <label className={FIELD}>
          对象编号
          <input
            type="text" name="targetId" maxLength={120} autoComplete="off" spellCheck={false}
            value={draft.targetId}
            onChange={(e) => edit({ targetId: e.target.value })}
            placeholder="完整编号，不是尾号"
            className={`${CONTROL} sm:w-48`}
          />
        </label>
        <label className={FIELD}>
          起始时间（年/月/日 时:分，北京时间）
          <input
            type="datetime-local" name="startAt"
            value={draft.startAt}
            onChange={(e) => apply({ startAt: e.target.value })}
            className={CONTROL}
          />
        </label>
        <label className={FIELD}>
          结束时间（年/月/日 时:分，北京时间）
          <input
            type="datetime-local" name="endAt"
            value={draft.endAt}
            onChange={(e) => apply({ endAt: e.target.value })}
            className={CONTROL}
          />
        </label>
        <button
          type="submit"
          className="h-9 rounded-lg bg-primary-600 px-4 text-sm font-medium text-white hover:bg-primary-700"
        >
          查询
        </button>
        {(hasAuditFilters(draft) || hasAuditFilters(filters)) && (
          <button
            type="button"
            onClick={resetFilters}
            className="h-9 rounded-lg px-3 text-xs font-medium text-neutral-500 hover:bg-neutral-100"
          >
            清除筛选
          </button>
        )}
      </form>
      <p className="-mt-2 mb-4 text-xs text-neutral-500">列表里的编号只显示尾号。点开一条日志，用「按此操作人筛选」「按此对象筛选」可以带入完整编号。</p>

      <Card className="overflow-hidden p-0">
        <div onClickCapture={(event) => {
          if (window.getSelection()?.toString().trim()) {
            event.preventDefault()
            event.stopPropagation()
          }
        }} onClick={(event) => {
          const target = event.target as HTMLElement
          const row = target.closest('tbody tr') as HTMLTableRowElement | null
          if (row && !target.closest('button') && !loading && !error && items[row.sectionRowIndex]) setSelected(items[row.sectionRowIndex])
        }}>
        <ConsoleTable items={items} columns={auditColumns(setSelected)}
          loading={loading} error={error ? { message: '日志加载失败，请稍后重试', onRetry: load } : null}
          empty={{ title: '暂无审计日志', description: hasAuditFilters(filters) ? '当前筛选条件下没有记录' : undefined }}
          total={total} page={page} pageSize={pageSize} onPageChange={setPage}
          onPageSizeChange={(s) => { setPageSize(s); setPage(1) }}
        />
        </div>
      </Card>
      <AuditDetailDrawer
        record={selected}
        onClose={() => setSelected(null)}
        onFilterActor={(row) => { setSelected(null); apply({ actorId: row.actorId ?? '' }) }}
        onFilterTarget={(row) => { setSelected(null); apply({ targetType: row.targetType, targetId: row.targetId ?? '' }) }}
      />
    </Page>
  )
}
