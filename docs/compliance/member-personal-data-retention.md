# 会员个人数据留存矩阵

> 全部数据类别的分类与保存期限总表见 [data-inventory-and-retention.md](data-inventory-and-retention.md)；本文件保留为会员个人数据这一块的明细，并由门禁直接校验。

> 适用范围：Kiosk C 端会员手机号登录后的个人数据、本人资产、浏览/外部跳转记录和 AI 服务结果。

本系统是 AI 求职打印服务终端，不是招聘平台。会员数据只用于本人登录、本人资产查看、本人 AI/打印服务记录和服务质量闭环；不记录投递结果、预约结果、企业筛选、面试邀约、Offer 或候选人处理状态。

## 留存矩阵

| 数据类别 | 存储位置 | 默认留存 | 清理 / 删除 | 边界 |
| --- | --- | --- | --- | --- |
| 短信验证码 | Redis `member:sms:code:*` | 5 分钟 | 验证成功、超限或 TTL 到期删除 | 不返回前端；生产环境禁止日志短信通道 |
| 会员会话 | Redis `member:session:*` + JWT `jti` | 30 分钟 | 登出、账号禁用、Redis TTL 到期删除 | token 只存 Kiosk React 内存，不写浏览器存储 |
| 同设备恢复凭证（FLOW1c） | Redis `member:restore:family:*`、`member:restore:user-families:*`；小程序本机 `zyd_restore` | 未使用 7 天失效；从显式登录算起最长 30 天（宽限期 30 秒） | 到期删除；主动退出、换绑手机、注销作废；旧凭证再现、账号停用或签发后状态变过时整组作废 | 只发给小程序（服务端按微信固定 Referer 确认），一体机拿不到；服务端只存摘要；访问令牌仍是 30 分钟 |
| 手机号身份 | PostgreSQL / SQLite `EndUser.phoneHash`、`phoneEnc` | 账号存在期间 | 账号治理流程处理；页面只展示脱敏手机号 | 不保存手机号明文字段 |
| 未登录 / 匿名 / 系统短期文件 | 私有对象存储 + `FileObject(retentionPolicy=system_short)` | normal 24 小时、sensitive 6 小时、高敏文件 1 小时 | 到期按 `expiresAt` 物理删除；本人或管理员可触发删除；删除动作留审计 | 仅用于本次服务、证件/临时/系统处理等短期场景，不进入会员长期资产 |
| 登录会员原始简历 / 原始求职材料 | 私有对象存储 + `FileObject(retentionPolicy=months_3/months_6)` | 默认 90 天 | 本人可延长至 180 天或主动删除；到期按 `expiresAt` 物理删除；删除动作留审计 | 原始文件首批不开放长期保存；签名 URL 访问，不暴露对象存储真实地址 |
| 登录会员优化后简历 / AI 派生成果物 | 私有对象存储 + `FileObject(retentionPolicy=months_3/months_6/long_term)` | 默认 90 天 | 本人确认保存条款后可延长至 180 天或长期保存；长期保存为 `expiresAt = null`；本人可删除 | 只服务本人查看、下载、打印，不向企业或合作机构提供 |
| 签名 URL | HMAC / COS 预签名 URL | 不超过 30 分钟；一体机「扫码带走」的下载地址不超过 10 分钟 | URL 到期失效 | 仅本人 token 换取，不在列表接口直接返回长期链接 |
| AI 简历结果 | `AiResumeResult` | 默认 24 小时 | 到期 cron 硬删；本人可删除关联记录 | 不长期保存简历派生文本。`optimize_draft` / `optimize_confirmed` 复用同一表与 TTL，不单独成行；删除 parse 按 taskId 级联；随账号注销走同一 AiResumeResult 清理 |
| AI 简历生成时的原始填写 | `AiResumeResult(kind=generate_input)`；AI 结果行另记已验签的一体机编号 `terminalId` | 与同一任务的 `generate` 结果同一条留存、同一个到期时间（默认 24 小时），不单独延长 | 到期 cron 硬删；本人删除该条生成记录时一并删除；随账号注销走同一 AiResumeResult 清理；数据导出列入 AI 结果元数据 | 只用于「按原样导出」：带任务号时按原话渲染，不带任务号时核对草稿是否照抄 AI 结果；不进「AI 服务记录」列表，不回显给任何人 |
| 模拟面试记录 | `MockInterviewSession` / `MockInterviewReport` | 匿名 2 小时；会员模拟面试 7 天 | 到期 cron 硬删；本人可删除 | 报告原文不写日志，不进入审计 payload |
| 模拟面试回答与语音转写 | `MockInterviewTurn.content` / `.transcriptText` | 随所属会话（匿名 2 小时；会员 7 天） | 会话被硬删时级联物理删除 | 落库的是**未脱敏原文**（本人回看报告要看到自己的原话）；不写日志、不进审计 payload |
| AI 助手对话 | 服务进程内存 `LlmChatService.sessions`（**不落库**） | 30 分钟无活动即淘汰；进程重启即失 | `pruneSessions` 按 TTL 主动淘汰 | 对话原文没有任何落库路径；审计只记 `sessionId / intent / provider` |
| 顾问会话的输入槽与钉住条目 | `AdvisorSession.slotsJson` / `AdvisorPin.content`；`AdvisorSession.topic` 只存固定标签，不存用户原话 | 24 小时（`ADVISOR_SESSION_TTL_HOURS`） | 到期由 `AdvisorRetentionTask` 每小时 cron 硬删，级联 pins/artifacts；删除写系统审计 | 用户的开场诉求只用于判作业型：送模型前遮盖，判完即弃，**不落库**；判型理由存固定句，不存模型复述。用户自己填的材料和主动钉住的条目落库的是**未脱敏原文**；脱敏只发生在送模型那一步，不回写本表；问答多轮上下文只在内存不落库。第七次发布前落库的旧会话仍含用户原话，随 24 小时到期清完 |
| 顾问产物 | `AdvisorArtifact.payloadJson` | 24 小时（`ADVISOR_ARTIFACT_TTL_HOURS`） | 会话过期时级联硬删；自身 TTL 先到时由同一 cron 单独硬删 | 打印生成的 PDF 是独立 `FileObject`，按其 `retentionPolicy` 留存，不随产物行消失 |
| AI 逐次用量明细 | `AiUsageRecord` | 默认 90 天（与 `AiServiceLog` 相同，读 `AI_SERVICE_LOG_RETENTION_DAYS`） | 到期由 `AiResultCleanupTask` 先按月汇总再分批硬删；会员注销时 `endUserId` 置空（`detachMemberAiUsageRecords`），不删行 | 只存功能、厂商、型号、状态、tokens、金额和已验签终端、机构、会员号，不含用户文本。置空后明细不再指向这个人；金额留到到期清理才滚进月汇总。账号注销入口仍未开放，置空函数不从拒绝路径调用 |
| AI 用量月汇总 | `AiUsageMonthlySummary` | 长期保留 | 不随明细到期删除 | 只有金额和次数（北京时间月份、功能、厂商、型号、状态、调用次数、已计量金额、未计量次数），不含个人信息，不含会员、终端或机构号 |
| 浏览记录 | `BrowseLog` | 默认 30 天 | 到期 cron 硬删；本人可删除 | 只记录本人浏览了哪个已发布目标 |
| 外部跳转记录 | `ExternalJumpLog` | 默认 30 天 | 到期 cron 硬删；本人可删除 | 只记录打开来源平台入口，不记录投递/预约结果 |
| 收藏记录 | `Favorite` | 账号存在期间 | 本人取消收藏即删除 | 收藏目标必须已审核已发布，标题由服务端派生 |
| 打印订单元数据 | `PrintTask` 本人关联字段 | 业务留痕期，当前只返回安全元数据 | 后续生产策略按财务/审计要求收口 | 不在“我的打印订单”返回文件 URL、哈希、支付敏感字段 |
| 反馈与通知 | `FeedbackTicket` / `MemberNotification` | 服务处理期 | 本人可查看；处理完成后按运营规则归档 | 只用于设备、打印、文件处理和一般建议反馈 |

## 已批准但未实施的数据类别

| 数据类别 | 计划存储 | 默认留存 | 清理 / 删除 | 边界 |
| --- | --- | --- | --- | --- |
| 简历智能上下文会话建议 | React 内存 | 当前公共终端会话 | 退出、切换账号、待机、硬隐私超时、BFCache 恢复失败或来源删除时清空 | 不写浏览器持久存储、URL、埋点或日志；Gate 0 已批准，功能未开发 |
| `ResumeProfileSnapshot`（长期复用候选） | 服务端加密字段，具体模型待单独评审 | 匿名或无专用同意最长 24 小时；会员专用同意后最长 90 天；均不得晚于来源简历到期 | 撤回同意、删除来源简历、删除关联 AI 记录、账号删除或 TTL 到期时级联硬删 | 不提供无限期保存；只服务本人；Admin、Partner、企业、校方和第三方工具不可读；当前无此模型 |

上述两项的正式字段、同意和删除契约见 [简历智能上下文与 AI 辅助填写契约](../product/resume-context-ai-assist-spec.md)。实现后必须把真实模型、常量和专项 verify 补入“当前验证门禁”，在此之前不得把规划行描述为已上线能力。

## 当前验证门禁

- `verify:member-auth`：验证码、手机号脱敏、会话 logout、禁用账号旧 session fail-closed。
- `verify:member-assets` / `verify:member-assets-c2d`：本人资产隔离、列表不返回 payload / 原文 / 存储 key。
- `verify:member-favorites-benefits`：收藏跨用户隔离、已发布目标校验、服务端派生标题。
- `verify:activity-logs`：浏览 / 外部跳转只记本人、目标必须已发布、TTL 清理。
- `verify:member-print-orders`：我的打印订单只返回安全元数据。
- `verify:member-data-retention`：本矩阵与关键 TTL 常量保持一致。
- `verify:ai-user-text-retention`：AI 自由文本的**落库与日志**口径 —— 派生出所有会构造 LLM/ASR 请求的模块，要求它们写入的每个模型都声明留存期限、且期限被 `deleteMany` 物理执行（只在读路径按 `expiresAt` 过滤不算清理）；同时断言这些模块的日志与审计 payload 不出现用户原话，以及本人回看时拿到的仍是自己写的原文而不是占位符。
- `verify:ai-usage-retention`：计量表与 AI 服务日志同一保留期，到期先按月汇总再分批删；汇总表只有金额和次数，不含个人信息。

> 边界说明：本矩阵只管「用户原话在我们这边怎么存、存多久、会不会进日志」。**用户原话要不要脱敏后再送给第三方大模型**是另一条链路，由 `verify:llm-input-pii-mask` 管；AI 助手对话与模拟面试转写这两条送模型路径目前仍是原文出境，属已登记的待裁决缺口，不要因为本矩阵写了「不写日志」就以为它们已经脱敏。
