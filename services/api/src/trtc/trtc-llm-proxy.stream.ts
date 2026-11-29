// ============================================================================
// 数字人语音转发检查：把一段**已经查过**的话写成 OpenAI 兼容的响应
//
// 腾讯云按流式读（stream:true）时：角色片段 → 按句切开的几段 → 结束片段 → [DONE]。
// 没要流式时回普通 JSON。两种写法里的文字逐字相同，切开再拼回去一个字不多、一个字不少。
// 本文件只管格式，不管内容：能走到这里的文字都已经过了检查，这里不生成、不改写任何一个字。
// ============================================================================

import { randomUUID } from 'node:crypto'
import type { Response } from 'express'

/** 响应里的模型名。固定写一个对外的名字，不把实际用的型号带出去。 */
const MODEL_LABEL = 'xiaoqing-voice'

/** 按句末标点切开，标点跟着前一句走，方便语音合成一句一句念。拼回去等于原文。 */
export function splitSpokenSentences(text: string): string[] {
  return text.match(/[^。！？!?；;\n]*[。！？!?；;\n]+|[^。！？!?；;\n]+$/gu) ?? []
}

/** OpenAI 的约定：只有明确要了 stream:true 才是流式，不写等于不要。 */
export function wantsStream(body: unknown): boolean {
  return (body as { stream?: unknown } | null | undefined)?.stream === true
}

/** 流式分片全文。整段一次写出：内容早已生成并查完，没有边生成边放这回事。 */
export function chatCompletionEvents(text: string): string {
  const base = { id: `chatcmpl-${randomUUID()}`, object: 'chat.completion.chunk', created: Math.floor(Date.now() / 1000), model: MODEL_LABEL }
  const chunk = (delta: Record<string, string>, finishReason: 'stop' | null) =>
    `data: ${JSON.stringify({ ...base, choices: [{ index: 0, delta, finish_reason: finishReason }] })}\n\n`
  return [
    chunk({ role: 'assistant', content: '' }, null),
    ...splitSpokenSentences(text).map((sentence) => chunk({ content: sentence }, null)),
    chunk({}, 'stop'),
    'data: [DONE]\n\n',
  ].join('')
}

export function chatCompletionJson(text: string): Record<string, unknown> {
  return {
    id: `chatcmpl-${randomUUID()}`,
    object: 'chat.completion',
    created: Math.floor(Date.now() / 1000),
    model: MODEL_LABEL,
    choices: [{ index: 0, message: { role: 'assistant', content: text }, finish_reason: 'stop' }],
  }
}

export function sendChatCompletion(res: Response, text: string, stream: boolean): void {
  // 对话内容不许被中间层缓存；反代若缓冲会把整段压到最后才放出去，语音要多等。
  res.setHeader('Cache-Control', 'no-store, no-transform')
  res.setHeader('X-Accel-Buffering', 'no')
  if (!stream) {
    res.status(200).json(chatCompletionJson(text))
    return
  }
  res.status(200)
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8')
  res.end(chatCompletionEvents(text))
}
