<!-- 本文件由 scripts/generate-project-graph.mjs 自动生成，请勿手改。 -->
<!-- 手改会在下次 `node scripts/generate-project-graph.mjs` 时被覆盖。 -->
# API 端点图谱

`713` 个端点，全局前缀 `/api/v1`（`services/api/src/main.ts` 的 `setGlobalPrefix`）。

端点来自 `@Controller` / `@Get` / `@Post` 等装饰器的**剥注释后**解析。
本仓库多数 controller 顶部有一整块历史路由清单注释；那些注释不参与本表，
所以**本表和注释不一致时，以本表为准**（本表反映装饰器，注释可能已过期）。

模型列 = 该端点调用的 service 在受限闭包内触达的 Prisma 模型（见 README 的边界说明）。


## `services/api/src/activities/activities.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/activities` | ActivitiesController.findAll | — | — | — |
| GET | `/api/v1/kiosk/activities/:id` | ActivitiesController.findOne | — | — | — |

## `services/api/src/activity/activity.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/activity/browse` | ActivityController.browse | — | ActivityService | BrowseLog<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>Job<br/>JobFair<br/>PolicyPost |
| POST | `/api/v1/activity/external-jump` | ActivityController.externalJump | — | ActivityService | BrowseLog<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>Job<br/>JobFair<br/>PolicyPost |

## `services/api/src/activity/me-activity.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/browse-logs` | MeActivityController.browseLogs | — | ActivityService | BrowseLog<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>Job<br/>JobFair<br/>PolicyPost |
| DELETE | `/api/v1/me/browse-logs/:id` | MeActivityController.deleteBrowseLog | — | ActivityService<br/>AuditService | AuditLog<br/>BrowseLog<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>Job<br/>JobFair<br/>PolicyPost |
| GET | `/api/v1/me/external-jump-logs` | MeActivityController.jumpLogs | — | ActivityService | BrowseLog<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>Job<br/>JobFair<br/>PolicyPost |
| DELETE | `/api/v1/me/external-jump-logs/:id` | MeActivityController.deleteJumpLog | — | ActivityService<br/>AuditService | AuditLog<br/>BrowseLog<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>Job<br/>JobFair<br/>PolicyPost |

## `services/api/src/admin-internal-accounts/admin-internal-accounts.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/internal-accounts` | AdminInternalAccountsController.list | admin | AdminInternalAccountsService | AuditLog<br/>User |
| PATCH | `/api/v1/admin/internal-accounts/:id/status` | AdminInternalAccountsController.setStatus | admin | AdminInternalAccountsService | AuditLog<br/>User |
| POST | `/api/v1/admin/internal-accounts/backup-admin/start` | AdminInternalAccountsController.startBackupAdmin | admin | BackupAdminCreateService | AuditLog<br/>User |
| POST | `/api/v1/admin/internal-accounts/backup-admin/verify` | AdminInternalAccountsController.verifyBackupAdmin | admin | BackupAdminCreateService | AuditLog<br/>User |
| POST | `/api/v1/admin/internal-accounts/search` | AdminInternalAccountsController.search | admin | AdminInternalAccountsService | AuditLog<br/>User |

## `services/api/src/admin-ops/admin-ops.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/alerts` | AdminOpsController.listAlerts | admin | AdminOpsService | AlertDisposition<br/>FeedbackTicket<br/>PrintTask<br/>Terminal<br/>TerminalHeartbeat |
| POST | `/api/v1/admin/alerts/disposition` | AdminOpsController.disposeAlert | admin | AdminAlertActionsService | AlertDisposition<br/>AuditLog<br/>FeedbackTicket<br/>PrintTask<br/>Terminal<br/>TerminalHeartbeat<br/>User |
| GET | `/api/v1/admin/print-tasks` | AdminOpsController.listPrintTasks | admin | AdminOpsService | AlertDisposition<br/>FeedbackTicket<br/>PrintTask<br/>Terminal<br/>TerminalHeartbeat |

## `services/api/src/admin-ops/org-device-alert-notify.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/orgs/:id/device-alert-notify` | SaveDeviceAlertWebhookDto.view | partner | OrgDeviceAlertWebhookService | AuditLog<br/>Organization |
| PUT | `/api/v1/admin/orgs/:id/device-alert-notify` | SaveDeviceAlertWebhookDto.save | partner | OrgDeviceAlertWebhookService | AuditLog<br/>Organization |
| POST | `/api/v1/admin/orgs/:id/device-alert-notify/test` | SaveDeviceAlertWebhookDto.test | partner | OrgDeviceAlertWebhookService | AuditLog<br/>Organization |
| GET | `/api/v1/partner/device-alert-notify` | SaveDeviceAlertWebhookDto.view | partner | OrgDeviceAlertWebhookService | AuditLog<br/>Organization |
| PUT | `/api/v1/partner/device-alert-notify` | SaveDeviceAlertWebhookDto.save | partner | OrgDeviceAlertWebhookService | AuditLog<br/>Organization |
| POST | `/api/v1/partner/device-alert-notify/test` | SaveDeviceAlertWebhookDto.test | partner | OrgDeviceAlertWebhookService | AuditLog<br/>Organization |

## `services/api/src/admin-orders-readonly/admin-orders-readonly.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/orders` | AdminOrdersReadonlyController.list | admin | AdminOrdersReadonlyService | AuditLog<br/>EndUser<br/>Order<br/>PaymentAttempt<br/>PrintTaskStatusLog<br/>Refund<br/>Terminal |
| GET | `/api/v1/admin/orders/:id` | AdminOrdersReadonlyController.getById | admin | AdminOrdersReadonlyService | AuditLog<br/>EndUser<br/>Order<br/>PaymentAttempt<br/>PrintTaskStatusLog<br/>Refund<br/>Terminal |

## `services/api/src/admin-print-scan/admin-fulfillment-lists.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/print-scan/copy-jobs` | AdminFulfillmentListsController.listCopyJobs | admin | AdminFulfillmentListsService | CopyJob<br/>Order<br/>PrintTask<br/>Terminal |
| GET | `/api/v1/admin/print-scan/material-pack-orders` | AdminFulfillmentListsController.listMaterialPackOrders | admin | AdminFulfillmentListsService | CopyJob<br/>Order<br/>PrintTask<br/>Terminal |

## `services/api/src/admin-print-scan/admin-print-scan.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/print-scan/tasks` | AdminPrintScanController.listTasks | admin | AdminPrintScanService | AuditLog<br/>DocumentProcessTask<br/>FileObject<br/>Order<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>Terminal |
| GET | `/api/v1/admin/print-scan/tasks/:type/:taskId` | AdminPrintScanController.getTaskDetail | admin | AdminPrintScanService | AuditLog<br/>DocumentProcessTask<br/>FileObject<br/>Order<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>Terminal |
| POST | `/api/v1/admin/print-scan/tasks/:type/:taskId/actions` | AdminPrintScanController.applyAction | admin | AdminPrintScanService | AuditLog<br/>DocumentProcessTask<br/>FileObject<br/>Order<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>Terminal |
| POST | `/api/v1/admin/print-scan/tasks/print/:taskId/close-unpaid` | AdminPrintScanController.closeUnpaidPrintTask | admin | AdminPrintScanService | AuditLog<br/>DocumentProcessTask<br/>FileObject<br/>Order<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>Terminal |

## `services/api/src/admin-users/admin-users.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/users` | AdminUsersController.list | admin | AdminUsersService | AiResumeResult<br/>AuditLog<br/>BrowseLog<br/>EndUser<br/>ExternalJumpLog<br/>FileObject<br/>PrintTask<br/>UserDataRequest |
| GET | `/api/v1/admin/users/:endUserId` | AdminUsersController.getDetail | admin | AdminUsersService | AiResumeResult<br/>AuditLog<br/>BrowseLog<br/>EndUser<br/>ExternalJumpLog<br/>FileObject<br/>PrintTask<br/>UserDataRequest |
| POST | `/api/v1/admin/users/:endUserId/closure` | AdminUsersController.closure | admin | MemberClosureService | AdvisorArtifact<br/>AdvisorPin<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitClaim<br/>BenefitGrant<br/>ContractReviewTask<br/>CopyJob<br/>DocumentProcessTask<br/>EndUser<br/>FairMaterialPrintBridge<br/>FeedbackReply<br/>FeedbackTicket<br/>FileObject<br/>InvoiceRequest<br/>JobAiRecommendation<br/>KioskSession<br/>MemberLegalConsent<br/>MemberServiceCredit<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>Order<br/>OrderItem<br/>OrderSubmissionLedger<br/>PaymentAttempt<br/>PiiFinding<br/>PrintTask<br/>PrintTaskStatusLog<br/>RedemptionRecord<br/>Refund<br/>ScanTask<br/>ServiceOrder<br/>StorageDeletion<br/>UserAiConsent<br/>UserDataRequest<br/>UserNotification<br/>VirtualPayOrder |
| POST | `/api/v1/admin/users/:endUserId/disable` | AdminUsersController.disable | admin | AdminUsersService | AiResumeResult<br/>AuditLog<br/>BrowseLog<br/>EndUser<br/>ExternalJumpLog<br/>FileObject<br/>PrintTask<br/>UserDataRequest |
| POST | `/api/v1/admin/users/:endUserId/restore` | AdminUsersController.restore | admin | AdminUsersService | AiResumeResult<br/>AuditLog<br/>BrowseLog<br/>EndUser<br/>ExternalJumpLog<br/>FileObject<br/>PrintTask<br/>UserDataRequest |
| POST | `/api/v1/admin/users/search` | AdminUsersController.search | admin | AdminUsersService | AiResumeResult<br/>AuditLog<br/>BrowseLog<br/>EndUser<br/>ExternalJumpLog<br/>FileObject<br/>PrintTask<br/>UserDataRequest |

## `services/api/src/advisor/advisor.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/advisor/availability` | CreateAdvisorSessionDto.availability | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| POST | `/api/v1/advisor/sessions` | CreateAdvisorSessionDto.create | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| GET | `/api/v1/advisor/sessions/:sessionId` | CreateAdvisorSessionDto.get | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| POST | `/api/v1/advisor/sessions/:sessionId/artifacts/:artifactId/print` | CreateAdvisorSessionDto.print | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| POST | `/api/v1/advisor/sessions/:sessionId/ask` | CreateAdvisorSessionDto.ask | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| POST | `/api/v1/advisor/sessions/:sessionId/forget` | CreateAdvisorSessionDto.forget | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| POST | `/api/v1/advisor/sessions/:sessionId/pins` | CreateAdvisorSessionDto.pin | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| DELETE | `/api/v1/advisor/sessions/:sessionId/pins/:pinId` | CreateAdvisorSessionDto.unpin | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| POST | `/api/v1/advisor/sessions/:sessionId/run` | CreateAdvisorSessionDto.run | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| PATCH | `/api/v1/advisor/sessions/:sessionId/skill` | CreateAdvisorSessionDto.switchSkill | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| POST | `/api/v1/advisor/sessions/:sessionId/slots` | CreateAdvisorSessionDto.fillSlot | — | AdvisorService | AdvisorArtifact<br/>AdvisorPin<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |

## `services/api/src/ai-access/admin-ai-access.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/ai-access` | AdminAiAccessController.get | admin | AiAccessService | AiUsageRecord<br/>AuditLog<br/>UserAiConsent |
| PUT | `/api/v1/admin/ai-access` | AdminAiAccessController.update | admin | AiAccessService | AiUsageRecord<br/>AuditLog<br/>UserAiConsent |

## `services/api/src/ai/ai.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/ai/logs` | AiController.getAiLogs | admin | AiLogService | AiServiceLog |
| GET | `/api/v1/admin/ai/usage` | AiController.getAiUsage | admin | AiLogService<br/>AiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord |
| POST | `/api/v1/assistant/chat` | AiController.chatWithAssistant | — | AiService<br/>AuditService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord |
| POST | `/api/v1/assistant/sessions/:sessionId/summary` | AiController.summarizeAssistantSession | — | AssistantSummaryService | AdvisorArtifact<br/>AdvisorSession<br/>AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| POST | `/api/v1/assistant/voice` | AiController.transcribeAssistantVoice | — | — | — |
| GET | `/api/v1/resume/export/pricing` | AiController.getResumeExportPricing | — | AiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord |
| POST | `/api/v1/resume/generate` | AiController.submitResumeGenerate | — | AiService<br/>AuditService<br/>MemberPrivacyService<br/>ResumeDraftSourceService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>KioskSession<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord<br/>Terminal<br/>UserAiConsent |
| GET | `/api/v1/resume/generate/:taskId` | AiController.getResumeGenerate | — | AiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord |
| POST | `/api/v1/resume/generate/export` | AiController.exportGeneratedResume | — | AiService<br/>AuditService<br/>MemberPrivacyService<br/>ResumeDraftSourceService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>KioskSession<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord<br/>Terminal<br/>UserAiConsent |
| POST | `/api/v1/resume/parse` | AiController.submitResumeParse | — | AiService<br/>AuditService<br/>MemberPrivacyService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord<br/>UserAiConsent |
| GET | `/api/v1/resume/records/:taskId` | AiController.getResumeRecord | — | AiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord |
| GET | `/api/v1/resume/records/:taskId/draft` | AiController.getResumeDraft | — | AiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord |
| PUT | `/api/v1/resume/records/:taskId/draft` | AiController.putResumeDraft | — | AiService<br/>MemberPrivacyService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord<br/>UserAiConsent |
| POST | `/api/v1/resume/records/:taskId/fact-check` | AiController.factCheckResume | — | AiService<br/>MemberPrivacyService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord<br/>UserAiConsent |
| GET | `/api/v1/resume/records/:taskId/optimize` | AiController.getResumeOptimize | — | AiService<br/>AuditService<br/>BenefitRedemptionService<br/>MemberPrivacyService<br/>ResumeDraftSourceService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>KioskSession<br/>Order<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord<br/>Terminal<br/>UserAiConsent |
| GET | `/api/v1/resume/records/:taskId/versions` | AiController.listResumeVersions | — | AiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord |
| POST | `/api/v1/resume/voice/transcribe` | AiController.transcribeResumeVoice | — | AiLogService<br/>AsrService | AiServiceLog |

## `services/api/src/ai/assistant-availability.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/assistant/availability` | AssistantAvailabilityController.availabilityProbe | — | — | — |

## `services/api/src/ai/assistant-session-forget.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/assistant/sessions/forget` | AssistantSessionForgetController.forget | — | — | — |

## `services/api/src/ai/career-plan.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/resume/career-plan/:taskId` | CareerPlanController.latest | — | CareerPlanService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewSession<br/>PrintTask<br/>RedemptionRecord<br/>UserAiConsent |
| POST | `/api/v1/resume/career-plan/:taskId` | CareerPlanController.generate | — | CareerPlanService<br/>MemberPrivacyService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewSession<br/>PrintTask<br/>RedemptionRecord<br/>UserAiConsent |
| POST | `/api/v1/resume/career-plan/:taskId/print` | CareerPlanController.print | — | CareerPlanService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewSession<br/>PrintTask<br/>RedemptionRecord<br/>UserAiConsent |

## `services/api/src/ai/fair-visit-plan.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/job-fairs/:fairId/visit-plan/:taskId` | FairVisitPlanController.latest | — | FairVisitPlanService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ExternalJumpLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobFair<br/>PrintTask<br/>RedemptionRecord |
| POST | `/api/v1/job-fairs/:fairId/visit-plan/:taskId` | FairVisitPlanController.generate | — | FairVisitPlanService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ExternalJumpLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobFair<br/>PrintTask<br/>RedemptionRecord |
| POST | `/api/v1/job-fairs/:fairId/visit-plan/:taskId/print` | FairVisitPlanController.print | — | FairVisitPlanService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ExternalJumpLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobFair<br/>PrintTask<br/>RedemptionRecord |

## `services/api/src/ai/job-fit.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/resume/job-fit` | JobFitRequestDto.analyze | — | GovernedJobFitService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>Job<br/>JobAiRecommendation<br/>JobAiSession<br/>RedemptionRecord<br/>UserAiConsent |
| GET | `/api/v1/resume/job-fit/:taskId` | JobFitRequestDto.latest | — | JobFitService | AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>Job<br/>PrintTask |
| POST | `/api/v1/resume/job-fit/:taskId/print` | JobFitRequestDto.print | — | JobFitService | AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>Job<br/>PrintTask |
| POST | `/api/v1/resume/job-fit/consent` | JobFitRequestDto.grantConsent | — | JobFitService | AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>Job<br/>PrintTask |
| DELETE | `/api/v1/resume/job-fit/consent/:taskId` | JobFitRequestDto.revokeConsent | — | JobFitService | AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>Job<br/>PrintTask |
| GET | `/api/v1/resume/job-fit/consent/:taskId` | JobFitRequestDto.consentStatus | — | JobFitService | AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>Job<br/>PrintTask |

## `services/api/src/ai/kiosk-ai-capabilities.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/ai/capabilities` | KioskAiCapabilitiesController.listCapabilities | — | — | — |

## `services/api/src/ai/llm/ai-config.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/ai-config` | AiConfigController.get | admin | LlmConfigService | — |
| GET | `/api/v1/admin/ai-config` | AiConfigController.getAll | admin | LlmConfigService | — |
| PUT | `/api/v1/admin/ai-config` | AiConfigController.update | admin | LlmConfigService | — |
| GET | `/api/v1/admin/ai-config/:featureKey` | AiConfigController.getOne | admin | LlmConfigService | — |
| PUT | `/api/v1/admin/ai-config/:featureKey` | AiConfigController.updateOne | admin | LlmConfigService | — |
| POST | `/api/v1/admin/ai-config/:featureKey/test` | AiConfigController.testOne | admin | LlmChatService<br/>LlmConfigService | AiServiceLog<br/>PolicyPost |
| POST | `/api/v1/admin/ai-config/test` | AiConfigController.test | admin | LlmChatService<br/>LlmConfigService | AiServiceLog<br/>PolicyPost |

## `services/api/src/ai/quota/admin-ai-quota-limit.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/ai/quota-limits` | AdminAiQuotaLimitController.get | admin | AiQuotaLimitService | AuditLog |
| PUT | `/api/v1/admin/ai/quota-limits` | AdminAiQuotaLimitController.update | admin | AiQuotaLimitService | AuditLog |
| POST | `/api/v1/admin/ai/quota-limits/reset` | AdminAiQuotaLimitController.reset | admin | AiQuotaLimitService | AuditLog |

## `services/api/src/ai/quota/ai-quota.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/ai/quota-usage` | AiQuotaController.adminUsage | admin | AiQuotaService | AiQuotaDaily<br/>AiQuotaReservation<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| GET | `/api/v1/kiosk/ai-quota` | AiQuotaController.kiosk | — | AiQuotaService | AiQuotaDaily<br/>AiQuotaReservation<br/>AuditLog<br/>BenefitGrant<br/>RedemptionRecord |
| GET | `/api/v1/me/ai-quota` | AiQuotaController.mine | — | — | — |

## `services/api/src/ai/resume-layout-adjust.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/resume/records/:taskId/layout-adjust` | ResumeLayoutAdjustController.adjustResumeLayout | — | AiService<br/>AuditService<br/>MemberPrivacyService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PriceConfig<br/>PrintTask<br/>RedemptionRecord<br/>UserAiConsent |

## `services/api/src/ai/resume-report-export.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/resume/records/:taskId/export` | ResumeReportExportController.export | — | — | — |

## `services/api/src/ai/safety/ai-safety-lexicon.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/ai-safety/lexicon` | AiSafetyLexiconController.get | admin | AiSafetyLexiconService | AiSafetyTerm<br/>AuditLog |
| PUT | `/api/v1/admin/ai-safety/lexicon` | AiSafetyLexiconController.put | admin | AiSafetyLexiconService | AiSafetyTerm<br/>AuditLog |

## `services/api/src/ai/self-assessment.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/resume/self-assessment` | SelfAssessmentController.submit | — | SelfAssessmentService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>RedemptionRecord |
| DELETE | `/api/v1/resume/self-assessment/:taskId` | SelfAssessmentController.withdraw | — | SelfAssessmentService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>RedemptionRecord |
| GET | `/api/v1/resume/self-assessment/:taskId` | SelfAssessmentController.latest | — | SelfAssessmentService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>RedemptionRecord |
| POST | `/api/v1/resume/self-assessment/:taskId/append` | SelfAssessmentController.appendToResume | — | AppendedSelfAssessmentService | AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask |
| POST | `/api/v1/resume/self-assessment/:taskId/print` | SelfAssessmentController.print | — | SelfAssessmentService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>RedemptionRecord |
| GET | `/api/v1/resume/self-assessment/questions` | SelfAssessmentController.questions | — | — | — |

## `services/api/src/ai/usage/admin-ai-usage.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/ai-usage/daily` | AdminAiUsageController.daily | admin | — | — |

## `services/api/src/assistant/daily-brief.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/assistant/daily-report` | DailyBriefController.create | — | DailyBriefService | Favorite<br/>Job<br/>JobFair<br/>Order<br/>PolicyPost<br/>SystemBroadcast |

## `services/api/src/audit/audit.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/audit-logs` | AuditController.list | admin | AuditService | AuditLog |

## `services/api/src/auth/auth.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/auth/admin/phone/initial-bind/cancel` | AuthController.cancelAdminInitialPhoneBind | admin | — | — |
| POST | `/api/v1/auth/admin/phone/initial-bind/start` | AuthController.startAdminInitialPhoneBind | admin | — | — |
| POST | `/api/v1/auth/admin/phone/initial-bind/verify` | AuthController.verifyAdminInitialPhoneBind | admin | — | — |
| POST | `/api/v1/auth/admin/phone/transfer/cancel` | AuthController.cancelAdminPhoneTransfer | admin | — | — |
| POST | `/api/v1/auth/admin/phone/transfer/start` | AuthController.startAdminPhoneTransfer | admin | AdminPhoneTransferService | AuditLog<br/>User |
| POST | `/api/v1/auth/admin/phone/transfer/verify` | AuthController.verifyAdminPhoneTransfer | admin | — | — |
| POST | `/api/v1/auth/login` | AuthController.login | — | AuthService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/auth/login/second-factor` | AuthController.completeSecondFactor | — | AuthService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/auth/login/second-factor/resend` | AuthController.resendSecondFactor | — | — | — |
| POST | `/api/v1/auth/login/sms` | AuthController.smsLogin | — | AuthService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/auth/logout` | AuthController.logout | — | — | — |
| GET | `/api/v1/auth/me` | AuthController.me | — | — | — |
| POST | `/api/v1/auth/password/change` | AuthController.changePassword | admin/partner | — | — |
| POST | `/api/v1/auth/password/first-admin-change` | AuthController.completeFirstAdminPasswordChange | — | — | — |
| POST | `/api/v1/auth/password/reset/complete` | AuthController.completePasswordReset | — | — | — |
| POST | `/api/v1/auth/password/reset/start` | AuthController.startPasswordReset | — | — | — |
| POST | `/api/v1/auth/password/reset/verify` | AuthController.verifyPasswordReset | — | — | — |
| POST | `/api/v1/auth/phone/code` | AuthController.sendOwnPhoneCode | — | — | — |
| POST | `/api/v1/auth/phone/initial-bind/start` | AuthController.startInitialPhoneBind | admin/partner | — | — |
| POST | `/api/v1/auth/phone/initial-bind/verify` | AuthController.verifyInitialPhoneBind | admin/partner | — | — |
| POST | `/api/v1/auth/phone/verify` | AuthController.verifyOwnPhone | — | — | — |
| POST | `/api/v1/auth/sms-code` | AuthController.sendSmsCode | — | — | — |

## `services/api/src/benefit-activities/admin-benefit-activities.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/benefit-activities` | AdminBenefitActivitiesController.list | admin | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |
| POST | `/api/v1/admin/benefit-activities` | AdminBenefitActivitiesController.create | admin | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |
| PATCH | `/api/v1/admin/benefit-activities/:id` | AdminBenefitActivitiesController.update | admin | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |
| GET | `/api/v1/admin/benefit-activities/:id/claims` | AdminBenefitActivitiesController.claims | admin | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |
| PATCH | `/api/v1/admin/benefit-activities/:id/end` | AdminBenefitActivitiesController.end | admin | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |
| PATCH | `/api/v1/admin/benefit-activities/:id/publish` | AdminBenefitActivitiesController.publish | admin | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |

## `services/api/src/benefit-activities/benefit-activities.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/activities` | BenefitActivitiesController.list | — | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |
| GET | `/api/v1/activities/:id` | BenefitActivitiesController.detail | — | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |
| POST | `/api/v1/activities/:id/claim` | BenefitActivitiesController.claim | — | BenefitActivitiesService | AuditLog<br/>BenefitActivity<br/>BenefitClaim<br/>BenefitGrant<br/>EndUser |

## `services/api/src/benefit-redemption/order-redeem.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/orders/:id/redeem` | OrderRedeemController.redeem | — | BenefitRedemptionService | AuditLog<br/>BenefitGrant<br/>Order<br/>RedemptionRecord |

## `services/api/src/branding/branding.admin.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/branding` | BrandingAdminController.get | admin | BrandingService | AuditLog<br/>BrandLogo<br/>PlatformSetting |
| PUT | `/api/v1/admin/branding` | BrandingAdminController.update | admin | BrandingService | AuditLog<br/>BrandLogo<br/>PlatformSetting |
| POST | `/api/v1/admin/branding/logo` | BrandingAdminController.uploadLogo | admin | BrandLogoService | AuditLog<br/>BrandLogo<br/>PlatformSetting |

## `services/api/src/branding/branding.public.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/public/brand` | BrandingPublicController.brand | — | BrandingService | AuditLog<br/>BrandLogo<br/>PlatformSetting |
| GET | `/api/v1/public/brand-logo/:assetId` | BrandingPublicController.logo | — | BrandLogoService | AuditLog<br/>BrandLogo<br/>PlatformSetting |
| GET | `/api/v1/public/kiosk-profile` | BrandingPublicController.kioskProfile | — | KioskProfileService | PlatformSetting<br/>Terminal |

## `services/api/src/bulk-publish/bulk-publish.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/bulk-publish/execute` | BulkPublishController.execute | admin | BulkPublishService | Job<br/>JobFair<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| POST | `/api/v1/admin/bulk-publish/preview` | BulkPublishController.preview | admin | BulkPublishService | Job<br/>JobFair<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |

## `services/api/src/common/health.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/health` | HealthController.health | — | — | — |
| GET | `/api/v1/health/cjk-font` | HealthController.cjkFont | admin | — | — |
| GET | `/api/v1/health/ready` | HealthController.ready | — | — | — |

## `services/api/src/community/community.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/community/feeds` | CommunityController.listFeeds | — | CommunityService | BenefitActivity<br/>PolicyPost<br/>SystemBroadcast |

## `services/api/src/companies/companies.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/companies` | CompaniesController.adminList | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| POST | `/api/v1/admin/companies` | CompaniesController.adminCreate | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| GET | `/api/v1/admin/companies/:id` | CompaniesController.adminGet | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| PATCH | `/api/v1/admin/companies/:id` | CompaniesController.adminUpdate | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| POST | `/api/v1/admin/companies/:id/jobs` | CompaniesController.adminLinkJobs | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| DELETE | `/api/v1/admin/companies/:id/jobs/:jobId` | CompaniesController.adminUnlinkJob | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| GET | `/api/v1/admin/companies/:id/linkable-jobs` | CompaniesController.adminLinkableJobs | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| PATCH | `/api/v1/admin/companies/:id/publish` | CompaniesController.adminPublish | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| PATCH | `/api/v1/admin/companies/:id/review` | CompaniesController.adminReview | admin | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| GET | `/api/v1/companies` | CompaniesController.list | — | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| GET | `/api/v1/companies/:id` | CompaniesController.detail | — | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| GET | `/api/v1/companies/:id/jobs` | CompaniesController.companyJobs | — | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| GET | `/api/v1/companies/filters` | CompaniesController.filters | — | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| GET | `/api/v1/companies/stats` | CompaniesController.stats | — | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| GET | `/api/v1/partner/companies` | CompaniesController.partnerList | partner | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| PATCH | `/api/v1/partner/companies/:id` | CompaniesController.partnerUpdate | partner | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| PATCH | `/api/v1/partner/companies/:id/publish` | CompaniesController.partnerUnpublish | partner | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |
| POST | `/api/v1/partner/companies/import` | CompaniesController.partnerImport | partner | CompaniesService | AuditLog<br/>CompanyProfile<br/>FairCompany<br/>Job<br/>Organization |

## `services/api/src/console-screen/console-screen.admin.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/screen/snapshot` | AdminScreenController.getAdminSnapshot | admin | ConsoleScreenService | AiServiceLog<br/>AlertDisposition<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>FairMaterial<br/>FairZone<br/>Job<br/>JobFair<br/>KioskSession<br/>PolicyPost<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>SyncLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat |
| GET | `/api/v1/admin/screen/terminals/:terminalId` | AdminScreenController.getAdminTerminalTwin | admin | ConsoleScreenService | AiServiceLog<br/>AlertDisposition<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>FairMaterial<br/>FairZone<br/>Job<br/>JobFair<br/>KioskSession<br/>PolicyPost<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>SyncLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat |

## `services/api/src/console-screen/console-screen.partner.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/partner/screen/snapshot` | PartnerScreenController.getPartnerSnapshot | partner | ConsoleScreenService | AiServiceLog<br/>AlertDisposition<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>FairMaterial<br/>FairZone<br/>Job<br/>JobFair<br/>KioskSession<br/>PolicyPost<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>SyncLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat |
| GET | `/api/v1/partner/screen/terminals/:terminalId` | PartnerScreenController.getPartnerTerminalTwin | partner | ConsoleScreenService | AiServiceLog<br/>AlertDisposition<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>FairMaterial<br/>FairZone<br/>Job<br/>JobFair<br/>KioskSession<br/>PolicyPost<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>SyncLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat |

## `services/api/src/console-screen/console-screen.usage.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/screen/usage` | UsageRangeQueryDto.getAdminUsage | admin | ConsoleScreenUsageService | AiServiceFact<br/>AiServiceLog<br/>AuditLog<br/>BrowseLog<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>FairMaterial<br/>FairZone<br/>Favorite<br/>Job<br/>JobFair<br/>KioskSession<br/>Order<br/>PolicyPost<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/partner/screen/usage` | UsageRangeQueryDto.getPartnerUsage | admin | ConsoleScreenUsageService | AiServiceFact<br/>AiServiceLog<br/>AuditLog<br/>BrowseLog<br/>CompanyProfile<br/>ExternalJumpLog<br/>FairCompany<br/>FairMaterial<br/>FairZone<br/>Favorite<br/>Job<br/>JobFair<br/>KioskSession<br/>Order<br/>PolicyPost<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>SyncLog<br/>Terminal |

## `services/api/src/content/ai-poster.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/ai-posters/generations` | AiPosterController.generate | admin | AiPosterService | — |
| GET | `/api/v1/admin/ai-posters/generations/:id` | AiPosterController.get | admin | AiPosterService | — |
| POST | `/api/v1/admin/ai-posters/generations/:id/accept` | AiPosterController.accept | admin | AiPosterService | — |
| GET | `/api/v1/admin/ai-posters/status` | AiPosterController.status | admin | AiPosterService | — |

## `services/api/src/content/content.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/ad-assets/:id/content` | ContentController.serveAssetContent | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| GET | `/api/v1/admin/ad-assets` | ContentController.listAssets | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| POST | `/api/v1/admin/ad-assets` | ContentController.uploadAsset | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| DELETE | `/api/v1/admin/ad-assets/:id` | ContentController.deleteAsset | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| PATCH | `/api/v1/admin/ad-assets/:id` | ContentController.updateAsset | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| POST | `/api/v1/admin/ad-assets/external-video` | ContentController.createExternalAsset | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| GET | `/api/v1/admin/ad-playlists` | ContentController.listPlaylists | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| POST | `/api/v1/admin/ad-playlists` | ContentController.createPlaylist | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| DELETE | `/api/v1/admin/ad-playlists/:id` | ContentController.deletePlaylist | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| PUT | `/api/v1/admin/ad-playlists/:id` | ContentController.updatePlaylist | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| GET | `/api/v1/admin/screensaver/terminals` | ContentController.listScreensaverTerminals | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| GET | `/api/v1/admin/terminals/:terminalId/screensaver-config` | ContentController.getTerminalConfig | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| PUT | `/api/v1/admin/terminals/:terminalId/screensaver-config` | ContentController.saveTerminalConfig | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |
| GET | `/api/v1/terminals/:terminalId/screensaver` | ContentController.getKioskPlaylist | admin | ContentService | AdAsset<br/>AdPlaylist<br/>AdPlaylistItem<br/>AuditLog<br/>Terminal<br/>TerminalScreensaverConfig |

## `services/api/src/contract-review/contract-review.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/contract-reviews` | ContractReviewController.create | — | ContractReviewLifecycleService | ContractReviewTask<br/>FileObject<br/>PrintTask |
| DELETE | `/api/v1/contract-reviews/:id` | ContractReviewController.remove | — | ContractReviewLifecycleService | ContractReviewTask<br/>FileObject<br/>PrintTask |
| GET | `/api/v1/contract-reviews/:id` | ContractReviewController.get | — | ContractReviewLifecycleService | ContractReviewTask<br/>FileObject<br/>PrintTask |
| POST | `/api/v1/contract-reviews/:id/confirm` | ContractReviewController.confirm | — | ContractReviewLifecycleService | ContractReviewTask<br/>FileObject<br/>PrintTask |
| POST | `/api/v1/contract-reviews/:id/report` | ContractReviewController.report | — | ContractReviewLifecycleService | ContractReviewTask<br/>FileObject<br/>PrintTask |
| POST | `/api/v1/contract-reviews/:id/report/keep` | ContractReviewController.keepReport | — | ContractReviewLifecycleService | ContractReviewTask<br/>FileObject<br/>PrintTask |
| GET | `/api/v1/contract-reviews/consent-scope` | ContractReviewController.consentScope | — | ContractReviewConsentService | ContractReviewTask<br/>UserAiConsent |
| DELETE | `/api/v1/contract-reviews/reports/:fileId` | ContractReviewController.abandonReport | — | ContractReviewLifecycleService | ContractReviewTask<br/>FileObject<br/>PrintTask |

## `services/api/src/copy-jobs/copy-agent.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/terminals/:terminalId/copy/jobs/:id/permit` | CopyAgentController.permit | — | CopyAgentService<br/>TerminalsService | AuditLog<br/>CopyJob<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCapability<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| POST | `/api/v1/terminals/:terminalId/copy/jobs/:id/result` | CopyAgentController.result | — | CopyAgentService<br/>TerminalsService | AuditLog<br/>CopyJob<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCapability<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| POST | `/api/v1/terminals/:terminalId/copy/jobs/:id/scan-result` | CopyAgentController.scanResult | — | CopyAgentService<br/>TerminalsService | AuditLog<br/>CopyJob<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCapability<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |

## `services/api/src/copy-jobs/copy-jobs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/copy/jobs` | CopyJobsController.create | — | CopyJobsService | AuditLog<br/>CopyJob<br/>Order<br/>Terminal<br/>TerminalCapability |
| GET | `/api/v1/copy/jobs/:id` | CopyJobsController.get | — | CopyJobsService | AuditLog<br/>CopyJob<br/>Order<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/copy/jobs/:id/cancel` | CopyJobsController.cancel | — | CopyJobsService | AuditLog<br/>CopyJob<br/>Order<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/copy/jobs/:id/confirm` | CopyJobsController.confirm | — | CopyJobsService | AuditLog<br/>CopyJob<br/>Order<br/>Terminal<br/>TerminalCapability |

## `services/api/src/device-fleet/device-fleet.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/device-fleet/overview` | DeviceFleetController.overview | admin | DeviceFleetService | Terminal<br/>TerminalScreensaverConfig<br/>TerminalSmartCampusConfig<br/>TerminalToolboxConfig |

## `services/api/src/document-conversion/document-conversion.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/document-conversion/capabilities` | DocumentConversionController.capabilities | — | DocumentConversionService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask |
| POST | `/api/v1/files/:id/convert` | DocumentConversionController.convert | — | AuditService<br/>DocumentConversionService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask |

## `services/api/src/files/files.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/files` | FilesController.list | admin | FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| POST | `/api/v1/files` | FilesController.upload | — | FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| DELETE | `/api/v1/files/:id` | FilesController.remove | — | AuditService<br/>FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| POST | `/api/v1/files/:id/complete` | FilesController.complete | — | FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| GET | `/api/v1/files/:id/content` | FilesController.content | — | FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| GET | `/api/v1/files/:id/download-url` | FilesController.downloadUrl | — | — | — |
| GET | `/api/v1/files/:id/preview-url` | FilesController.previewUrl | — | — | — |
| PUT | `/api/v1/files/:id/raw` | FilesController.rawUpload | — | — | — |
| PATCH | `/api/v1/files/:id/retention` | FilesController.updateRetention | — | AuditService<br/>FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| GET | `/api/v1/files/:id/url` | FilesController.signedUrl | — | AuditService<br/>FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| POST | `/api/v1/files/cleanup-expired` | FilesController.cleanupExpired | admin | AuditService<br/>FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| POST | `/api/v1/files/kiosk-upload` | FilesController.kioskUpload | — | — | — |
| GET | `/api/v1/files/lifecycle-summary` | FilesController.lifecycleSummary | admin | FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |
| POST | `/api/v1/files/upload-intent` | FilesController.uploadIntent | — | FilesService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>StorageDeletion |

## `services/api/src/first-order/first-order-incidents.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/first-order/incidents` | AdminFirstOrderIncidentsController.directory | admin | FirstOrderIncidentsService | AuditLog<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| POST | `/api/v1/admin/first-order/incidents` | AdminFirstOrderIncidentsController.create | admin | FirstOrderIncidentsService | AuditLog<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| POST | `/api/v1/admin/first-order/incidents` | AdminFirstOrderIncidentsController.create | admin | FirstOrderIncidentsService | AuditLog<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| PATCH | `/api/v1/admin/first-order/incidents/:id` | AdminFirstOrderIncidentsController.update | admin | FirstOrderIncidentsService | AuditLog<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| PATCH | `/api/v1/admin/first-order/incidents/:id` | AdminFirstOrderIncidentsController.update | admin | FirstOrderIncidentsService | AuditLog<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |

## `services/api/src/first-order/first-order.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/first-order/deployments/:id/end` | AdminFirstOrderController.end | admin | FirstOrderProjectsService | AuditLog<br/>Organization<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| GET | `/api/v1/admin/first-order/overview` | AdminFirstOrderController.overview | admin | FirstOrderProjectsService | AuditLog<br/>Organization<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| GET | `/api/v1/admin/first-order/overview` | AdminFirstOrderController.overview | admin | FirstOrderProjectsService | AuditLog<br/>Organization<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| POST | `/api/v1/admin/first-order/projects` | AdminFirstOrderController.createProject | admin | FirstOrderProjectsService | AuditLog<br/>Organization<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| PATCH | `/api/v1/admin/first-order/projects/:id` | AdminFirstOrderController.updateProject | admin | FirstOrderProjectsService | AuditLog<br/>Organization<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| POST | `/api/v1/admin/first-order/projects/:id/deployments` | AdminFirstOrderController.deploy | admin | FirstOrderProjectsService | AuditLog<br/>Organization<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceIncidentEvent<br/>ServiceProject<br/>ServiceReport<br/>Terminal |
| GET | `/api/v1/admin/first-order/projects/:id/report-preview` | AdminFirstOrderController.preview | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| GET | `/api/v1/admin/first-order/projects/:id/report-preview` | AdminFirstOrderController.preview | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| POST | `/api/v1/admin/first-order/projects/:id/reports` | AdminFirstOrderController.createReport | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| POST | `/api/v1/admin/first-order/projects/:id/reports` | AdminFirstOrderController.createReport | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| GET | `/api/v1/admin/first-order/reports` | AdminFirstOrderController.reportDirectory | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| GET | `/api/v1/admin/first-order/reports/:id` | AdminFirstOrderController.report | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| GET | `/api/v1/admin/first-order/reports/:id` | AdminFirstOrderController.report | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| POST | `/api/v1/admin/first-order/reports/:id/acknowledge` | AdminFirstOrderController.acknowledge | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| GET | `/api/v1/admin/first-order/reports/:id/csv` | AdminFirstOrderController.csv | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |
| GET | `/api/v1/admin/first-order/reports/:id/csv` | AdminFirstOrderController.csv | admin | FirstOrderReportsService | AuditLog<br/>KioskSession<br/>PrintTask<br/>ServiceDeployment<br/>ServiceIncident<br/>ServiceProject<br/>ServiceReport<br/>Terminal<br/>TerminalHeartbeat |

## `services/api/src/help/help.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/help` | HelpController.findAll | — | — | — |

## `services/api/src/invoices/admin-invoice.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/invoice-requests/:id/issue` | AdminInvoiceController.issue | admin | AdminInvoiceService | AuditLog<br/>EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |
| POST | `/api/v1/admin/invoice-requests/:id/return` | AdminInvoiceController.returnRequest | admin | AdminInvoiceService | AuditLog<br/>EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |
| GET | `/api/v1/admin/orders/:id/invoice` | AdminInvoiceController.getByOrder | admin | AdminInvoiceService | AuditLog<br/>EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |

## `services/api/src/invoices/kiosk-invoice-sessions.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/kiosk/invoice-sessions` | KioskInvoiceSessionsController.create | — | InvoiceSessionsService | EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |
| GET | `/api/v1/kiosk/invoice-sessions/:sessionId` | KioskInvoiceSessionsController.poll | — | InvoiceSessionsService | EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |
| POST | `/api/v1/kiosk/invoice-sessions/:sessionId/submit` | KioskInvoiceSessionsController.submit | — | InvoiceSessionsService | EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |
| POST | `/api/v1/kiosk/invoice-sessions/scene/resolve` | KioskInvoiceSessionsController.resolve | — | InvoiceSessionsService | EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |

## `services/api/src/invoices/member-invoice.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/invoice-orders` | MemberInvoiceController.list | — | InvoiceRequestsService | EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |
| POST | `/api/v1/me/invoice-requests` | MemberInvoiceController.create | — | InvoiceRequestsService | EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |
| GET | `/api/v1/me/invoice-requests/:id` | MemberInvoiceController.getOne | — | InvoiceRequestsService | EndUser<br/>InvoiceRequest<br/>Order<br/>ServiceOrder |

## `services/api/src/job-ai/job-ai.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/jobs` | JobAiController.list | — | JobAiService<br/>KioskJobBoardService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>Job<br/>JobAiRecommendation<br/>JobAiSession<br/>KioskJobBoardConfig<br/>RedemptionRecord<br/>Terminal<br/>UserAiConsent |
| DELETE | `/api/v1/jobs/:id` | JobAiController.remove | — | JobAiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>Job<br/>JobAiRecommendation<br/>JobAiSession<br/>RedemptionRecord<br/>UserAiConsent |
| POST | `/api/v1/jobs/:id/ai/explain` | JobAiController.explain | — | JobAiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>Job<br/>JobAiRecommendation<br/>JobAiSession<br/>RedemptionRecord<br/>UserAiConsent |
| POST | `/api/v1/jobs/:id/ai/match` | JobAiController.match | — | GovernedJobFitService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>Job<br/>JobAiRecommendation<br/>JobAiSession<br/>RedemptionRecord<br/>UserAiConsent |
| POST | `/api/v1/jobs/ai/recommendations` | JobAiController.recommendations | — | JobAiService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiResumeResult<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>Job<br/>JobAiRecommendation<br/>JobAiSession<br/>RedemptionRecord<br/>UserAiConsent |

## `services/api/src/job-applications/job-applications.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/job-applications` | JobApplicationsController.list | — | — | — |
| POST | `/api/v1/me/job-applications` | JobApplicationsController.create | — | JobApplicationsService<br/>KioskJobBoardService | Job<br/>JobApplication<br/>KioskJobBoardConfig<br/>Terminal |
| DELETE | `/api/v1/me/job-applications/:id` | JobApplicationsController.remove | — | — | — |
| PATCH | `/api/v1/me/job-applications/:id` | JobApplicationsController.update | — | JobApplicationsService | Job<br/>JobApplication |

## `services/api/src/job-materials/job-materials.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/job-materials/generate` | JobMaterialsController.generate | — | JobMaterialsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PrintTask |
| GET | `/api/v1/job-materials/summary` | JobMaterialsController.summary | — | JobMaterialsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PrintTask |
| GET | `/api/v1/job-materials/templates` | JobMaterialsController.templates | — | JobMaterialsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PrintTask |
| GET | `/api/v1/job-materials/templates` | JobMaterialsController.templates | — | JobMaterialsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PrintTask |
| POST | `/api/v1/job-materials/templates` | JobMaterialsController.createTemplate | — | JobMaterialsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PrintTask |
| PATCH | `/api/v1/job-materials/templates/:id` | JobMaterialsController.updateTemplate | — | JobMaterialsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PrintTask |
| PATCH | `/api/v1/job-materials/templates/:id/publish` | JobMaterialsController.publishTemplate | — | JobMaterialsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobMaterialTemplate<br/>PrintTask |

## `services/api/src/job-sync/job-sync.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/job-sync/sources` | JobSyncController.listApiSources | admin | — | — |
| GET | `/api/v1/admin/job-sync/sources/:sourceId` | JobSyncController.getSource | admin | — | — |
| PATCH | `/api/v1/admin/job-sync/sources/:sourceId/enabled` | JobSyncController.setSourceEnabled | admin | JobSyncService | AuditLog<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FileObject<br/>Job<br/>JobDataQualitySnapshot<br/>JobFair<br/>JobSource<br/>PrintTask<br/>SyncLog |
| GET | `/api/v1/admin/job-sync/sources/:sourceId/impact` | JobSyncController.getSourceImpact | admin | JobSyncService | AuditLog<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FileObject<br/>Job<br/>JobDataQualitySnapshot<br/>JobFair<br/>JobSource<br/>PrintTask<br/>SyncLog |
| PUT | `/api/v1/admin/job-sync/sources/:sourceId/response-config` | JobSyncController.updateResponseConfig | admin | — | — |
| POST | `/api/v1/admin/job-sync/sources/:sourceId/trigger` | JobSyncController.triggerSync | admin | — | — |
| POST | `/api/v1/admin/job-sync/sources/:sourceId/unpublish-content` | JobSyncController.unpublishSourceContent | admin | JobSyncService | AuditLog<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FileObject<br/>Job<br/>JobDataQualitySnapshot<br/>JobFair<br/>JobSource<br/>PrintTask<br/>SyncLog |

## `services/api/src/jobs/admin-fairs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/fairs` | AdminFairsController.listFairs | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| GET | `/api/v1/admin/fairs/:id` | AdminFairsController.getFairDetail | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| PATCH | `/api/v1/admin/fairs/:id` | AdminFairsController.updateFair | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| POST | `/api/v1/admin/fairs/:id/companies` | AdminFairsController.createCompany | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| DELETE | `/api/v1/admin/fairs/:id/companies/:companyId` | AdminFairsController.deleteCompany | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| PATCH | `/api/v1/admin/fairs/:id/companies/:companyId` | AdminFairsController.updateCompany | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| POST | `/api/v1/admin/fairs/:id/materials` | AdminFairsController.uploadMaterial | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| DELETE | `/api/v1/admin/fairs/:id/materials/:materialId` | AdminFairsController.deleteMaterial | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| PATCH | `/api/v1/admin/fairs/:id/materials/:materialId` | AdminFairsController.updateMaterial | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| PATCH | `/api/v1/admin/fairs/:id/materials/:materialId/publish` | AdminFairsController.publishMaterial | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| GET | `/api/v1/admin/fairs/:id/stats` | AdminFairsController.getStats | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| DELETE | `/api/v1/admin/fairs/:id/venue-guide` | AdminFairsController.deleteVenueGuide | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| GET | `/api/v1/admin/fairs/:id/venue-guide` | AdminFairsController.getVenueGuide | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| PUT | `/api/v1/admin/fairs/:id/venue-guide` | AdminFairsController.saveVenueGuide | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| POST | `/api/v1/admin/fairs/:id/zones` | AdminFairsController.createZone | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| DELETE | `/api/v1/admin/fairs/:id/zones/:zoneId` | AdminFairsController.deleteZone | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| PATCH | `/api/v1/admin/fairs/:id/zones/:zoneId` | AdminFairsController.updateZone | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| GET | `/api/v1/job-fairs/materials/:materialId/content` | AdminFairsController.serveMaterialContent | admin | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |

## `services/api/src/jobs/jobs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/fair-sources` | JobsController.getFairSources | admin | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/admin/fair-sources/:id/publish` | JobsController.publishFairSource | admin | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/admin/fair-sources/:id/review` | JobsController.reviewFairSource | admin | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/admin/import-batches` | JobsController.getAdminImportBatches | admin | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/admin/job-sources` | JobsController.getJobSources | admin | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/admin/job-sources/:id/publish` | JobsController.publishJobSource | admin | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/admin/job-sources/:id/review` | JobsController.reviewJobSource | admin | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/admin/jobs/quality-summary` | JobsController.getAdminJobQualitySummary | admin | JobQualityService | Job<br/>JobDataQualitySnapshot |
| GET | `/api/v1/job-fairs` | JobsController.getJobFairs | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/job-fairs/:id` | JobsController.getJobFairById | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/job-fairs/:id/companies` | JobsController.getFairCompanies | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/job-fairs/:id/companies/:companyId` | JobsController.getFairCompanyById | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/job-fairs/:id/companies/:companyId/print-url` | JobsController.prepareFairCompanyPrint | — | FairCompanyPrintService | AuditLog<br/>FairCompany<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobFair<br/>PrintTask |
| GET | `/api/v1/job-fairs/:id/detail` | JobsController.getJobFairDetail | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/job-fairs/:id/map` | JobsController.getFairMap | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/job-fairs/:id/materials` | JobsController.getFairMaterials | — | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| POST | `/api/v1/job-fairs/:id/materials/:materialId/print-url` | JobsController.prepareFairMaterialPrint | — | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| GET | `/api/v1/job-fairs/:id/stats` | JobsController.getFairStats | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/job-fairs/:id/venue-guide` | JobsController.getFairVenueGuide | — | AdminFairsService | AuditLog<br/>FairCompany<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>FairZone<br/>FileObject<br/>JobFair<br/>PrintTask |
| GET | `/api/v1/job-fairs/:id/zones` | JobsController.getFairZones | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/jobs` | JobsController.getJobs | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/jobs/:id` | JobsController.getJobById | — | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/jobs/requirement-stats` | JobsController.getJobRequirementStats | — | JobRequirementStatsService | Job |
| GET | `/api/v1/partner/dashboard` | JobsController.getPartnerDashboard | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/partner/data-sources` | JobsController.getPartnerDataSources | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/partner/data-sources` | JobsController.createPartnerDataSource | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/partner/data-sources/:id/archive` | JobsController.archivePartnerDataSource | partner | JobsPartnerService | AuditLog<br/>Job<br/>JobDataQualitySnapshot<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog |
| POST | `/api/v1/partner/data-sources/:id/rotate-credential` | JobsController.rotatePartnerDataSourceCredential | partner | JobsPartnerService | AuditLog<br/>Job<br/>JobDataQualitySnapshot<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog |
| PATCH | `/api/v1/partner/data-sources/:id/toggle` | JobsController.togglePartnerDataSource | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/partner/data-sources/:id/unarchive` | JobsController.unarchivePartnerDataSource | partner | JobsPartnerService | AuditLog<br/>Job<br/>JobDataQualitySnapshot<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog |
| GET | `/api/v1/partner/data-sources/capabilities` | JobsController.getPartnerDataSourceCapabilities | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| DELETE | `/api/v1/partner/excel/:batchId` | JobsController.cancelExcelImport | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/partner/excel/:batchId/confirm` | JobsController.confirmExcelImport | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/partner/excel/mapping-rule` | JobsController.getMappingRule | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/partner/excel/parse` | JobsController.parseExcel | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/partner/excel/preview` | JobsController.previewExcel | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/partner/excel/template` | JobsController.downloadExcelTemplate | partner | — | — |
| GET | `/api/v1/partner/fairs` | JobsController.getPartnerFairs | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/partner/fairs/:id` | JobsController.updatePartnerFair | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/partner/fairs/:id/publish` | JobsController.unpublishPartnerFair | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/partner/fairs/import` | JobsController.importFairs | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/partner/jobs` | JobsController.getPartnerJobs | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/partner/jobs/:id` | JobsController.updatePartnerJob | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| PATCH | `/api/v1/partner/jobs/:id/publish` | JobsController.unpublishPartnerJob | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/partner/jobs/import` | JobsController.importJobs | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| GET | `/api/v1/partner/jobs/quality-summary` | JobsController.getPartnerJobQualitySummary | partner | — | — |
| GET | `/api/v1/partner/sync-logs` | JobsController.getPartnerSyncLogs | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |

## `services/api/src/jobs/kiosk-campus-recruitment-stats.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/campus/recruitment-stats` | KioskCampusRecruitmentStatsController.getRecruitmentStats | — | CampusRecruitmentStatsService<br/>KioskJobBoardService | Job<br/>JobFair<br/>KioskJobBoardConfig<br/>Terminal |

## `services/api/src/jobs/partner-fairs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/partner/fairs/:id/materials` | PartnerFairsController.getMaterials | partner | FairMaterialService | AuditLog<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobFair<br/>PrintTask |
| POST | `/api/v1/partner/fairs/:id/materials` | PartnerFairsController.uploadMaterial | partner | FairMaterialService | AuditLog<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobFair<br/>PrintTask |
| DELETE | `/api/v1/partner/fairs/:id/materials/:materialId` | PartnerFairsController.deleteMaterial | partner | FairMaterialService | AuditLog<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobFair<br/>PrintTask |
| PATCH | `/api/v1/partner/fairs/:id/materials/:materialId` | PartnerFairsController.updateMaterial | partner | FairMaterialService | AuditLog<br/>FairMaterial<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobFair<br/>PrintTask |
| DELETE | `/api/v1/partner/fairs/:id/venue-guide` | PartnerFairsController.deleteVenueGuide | partner | FairVenueGuideService | AuditLog<br/>FairCompany<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>JobFair |
| GET | `/api/v1/partner/fairs/:id/venue-guide` | PartnerFairsController.getVenueGuide | partner | FairVenueGuideService | AuditLog<br/>FairCompany<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>JobFair |
| PUT | `/api/v1/partner/fairs/:id/venue-guide` | PartnerFairsController.saveVenueGuide | partner | FairVenueGuideService | AuditLog<br/>FairCompany<br/>FairVenueFacility<br/>FairVenueGuide<br/>FairVenueHall<br/>JobFair |
| GET | `/api/v1/partner/fairs/:id/zones` | PartnerFairsController.getZones | partner | FairCompanyZoneService | AuditLog<br/>FairCompany<br/>FairZone<br/>JobFair |
| POST | `/api/v1/partner/fairs/:id/zones` | PartnerFairsController.createZone | partner | FairCompanyZoneService | AuditLog<br/>FairCompany<br/>FairZone<br/>JobFair |
| DELETE | `/api/v1/partner/fairs/:id/zones/:zoneId` | PartnerFairsController.deleteZone | partner | FairCompanyZoneService | AuditLog<br/>FairCompany<br/>FairZone<br/>JobFair |
| PATCH | `/api/v1/partner/fairs/:id/zones/:zoneId` | PartnerFairsController.updateZone | partner | FairCompanyZoneService | AuditLog<br/>FairCompany<br/>FairZone<br/>JobFair |

## `services/api/src/jobs/recruitment-integration.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/partner/data-sources/integration-contract` | RecruitmentIntegrationController.getContract | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/partner/data-sources/preflight/fairs` | RecruitmentIntegrationController.preflightFairs | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |
| POST | `/api/v1/partner/data-sources/preflight/jobs` | RecruitmentIntegrationController.preflightJobs | partner | JobsService | FairCompany<br/>FairZone<br/>FieldMappingRule<br/>ImportBatch<br/>ImportRecord<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PolicyPost<br/>SyncLog<br/>Terminal |

## `services/api/src/kiosk-session/kiosk-session.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/kiosk/session/end` | KioskSessionController.end | — | KioskSessionService | KioskSession<br/>MockInterviewTurn<br/>ServiceOrder<br/>Terminal |
| POST | `/api/v1/kiosk/session/heartbeat` | KioskSessionController.heartbeat | — | KioskSessionService | KioskSession<br/>MockInterviewTurn<br/>ServiceOrder<br/>Terminal |
| POST | `/api/v1/kiosk/session/start` | KioskSessionController.start | — | KioskSessionService | KioskSession<br/>MockInterviewTurn<br/>ServiceOrder<br/>Terminal |

## `services/api/src/legal/admin-legal-docs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/legal-doc-versions` | AdminLegalDocsController.list | admin | LegalService | AuditLog<br/>LegalDocVersion |
| POST | `/api/v1/admin/legal-doc-versions` | AdminLegalDocsController.create | admin | LegalService | AuditLog<br/>LegalDocVersion |
| GET | `/api/v1/admin/legal-doc-versions/:id` | AdminLegalDocsController.getOne | admin | LegalService | AuditLog<br/>LegalDocVersion |
| PATCH | `/api/v1/admin/legal-doc-versions/:id/activate` | AdminLegalDocsController.activate | admin | LegalService | AuditLog<br/>LegalDocVersion |

## `services/api/src/legal/legal.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/legal/:type` | LegalController.getActive | — | LegalService | AuditLog<br/>LegalDocVersion |

## `services/api/src/licenses/license.admin.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/licenses/:id` | LicenseAdminController.getOne | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| PATCH | `/api/v1/admin/licenses/:id` | LicenseAdminController.update | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| POST | `/api/v1/admin/licenses/:id/renew` | LicenseAdminController.renew | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| POST | `/api/v1/admin/licenses/:id/resume` | LicenseAdminController.resume | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| POST | `/api/v1/admin/licenses/:id/revoke` | LicenseAdminController.revoke | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| POST | `/api/v1/admin/licenses/:id/suspend` | LicenseAdminController.suspend | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| GET | `/api/v1/admin/licenses/attention` | LicenseAdminController.attention | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| PUT | `/api/v1/admin/orgs/:orgId/license-mode` | LicenseAdminController.setMode | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| GET | `/api/v1/admin/orgs/:orgId/licenses` | LicenseAdminController.orgDetail | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |
| POST | `/api/v1/admin/orgs/:orgId/licenses` | LicenseAdminController.create | admin | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |

## `services/api/src/licenses/license.partner.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/partner/license` | LicensePartnerController.get | partner | LicenseService | AuditLog<br/>License<br/>Organization<br/>Terminal |

## `services/api/src/materials/materials.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/materials/tasks` | MaterialsController.createTask | — | MaterialsService | DocumentProcessTask<br/>FileObject<br/>PiiFinding |
| GET | `/api/v1/materials/tasks/:id` | MaterialsController.getTask | — | MaterialsService | DocumentProcessTask<br/>FileObject<br/>PiiFinding |
| POST | `/api/v1/materials/tasks/:id/manual-confirmation` | MaterialsController.confirmManualCheck | — | MaterialsManualConfirmationService | AuditLog<br/>DocumentProcessTask<br/>FileObject<br/>PiiFinding |
| POST | `/api/v1/materials/tasks/:id/pii-findings/decisions` | MaterialsController.decidePiiFindings | — | MaterialsService | DocumentProcessTask<br/>FileObject<br/>PiiFinding |
| GET | `/api/v1/materials/tasks/:id/print-param-suggestions` | MaterialsController.getPrintParamSuggestions | — | PrintParamSuggestionService | DocumentProcessTask<br/>FileObject<br/>PiiFinding |

## `services/api/src/member-assets/member-assets.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/ai-records` | MemberAssetsController.aiRecords | — | MemberAssetsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>FileObject<br/>JobAiSession |
| DELETE | `/api/v1/me/ai-records/:id` | MemberAssetsController.deleteAiRecord | — | — | — |
| GET | `/api/v1/me/documents` | MemberAssetsController.documents | — | MemberAssetsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>FileObject<br/>JobAiSession |
| GET | `/api/v1/me/documents/deleted` | MemberAssetsController.deletedDocuments | — | MemberAssetsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>FileObject<br/>JobAiSession |
| DELETE | `/api/v1/me/qa-records/:id` | MemberAssetsController.deleteQaRecord | — | — | — |
| GET | `/api/v1/me/resumes` | MemberAssetsController.resumes | — | MemberAssetsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>FileObject<br/>JobAiSession |
| DELETE | `/api/v1/me/resumes/:id` | MemberAssetsController.deleteResume | — | — | — |

## `services/api/src/member-auth/member-auth.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/member/auth/login` | MemberAuthController.login | — | MemberAuthService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/auth/logout` | MemberAuthController.logout | — | — | — |
| POST | `/api/v1/member/auth/qr/:ticketId/claim` | MemberAuthController.claimQrLogin | — | MemberQrLoginService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/auth/qr/:ticketId/confirm` | MemberAuthController.confirmQrLogin | — | MemberQrLoginService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/auth/qr/:ticketId/confirm-by-token` | MemberAuthController.confirmQrLoginByToken | — | MemberQrLoginService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| GET | `/api/v1/member/auth/qr/:ticketId/status` | MemberAuthController.qrLoginStatus | — | MemberQrLoginService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/auth/qr/create` | MemberAuthController.createQrLogin | — | MemberQrLoginService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/auth/restore` | MemberAuthController.restoreSession | — | MemberRestoreService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/auth/restore/revoke` | MemberAuthController.revokeRestore | — | — | — |
| POST | `/api/v1/member/auth/sms-code` | MemberAuthController.sendSmsCode | — | MemberAuthService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/auth/step-up/sms-code` | MemberAuthController.sendStepUpCode | — | MemberStepUpService | AuditLog<br/>EndUser |
| POST | `/api/v1/member/auth/step-up/verify` | MemberAuthController.verifyStepUp | — | MemberStepUpService | AuditLog<br/>EndUser |
| POST | `/api/v1/member/auth/wx-login` | MemberAuthController.wxLogin | — | MemberAuthService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/auth/wx-resignin` | MemberAuthController.wxResignin | — | MemberAuthService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| GET | `/api/v1/member/me` | MemberAuthController.me | — | MemberAuthService | EndUser<br/>LegalDocVersion<br/>MemberLegalConsent |
| POST | `/api/v1/member/phone/rebind` | MemberAuthController.rebindPhone | — | MemberPhoneRebindService | AuditLog<br/>EndUser |

## `services/api/src/member-benefits/admin-member-benefits.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/member-benefits` | AdminMemberBenefitsController.list | admin | AdminMemberBenefitsService | AuditLog<br/>BenefitGrant<br/>EndUser |
| POST | `/api/v1/admin/member-benefits` | AdminMemberBenefitsController.grant | admin | AdminMemberBenefitsService | AuditLog<br/>BenefitGrant<br/>EndUser |
| PATCH | `/api/v1/admin/member-benefits/:id/revoke` | AdminMemberBenefitsController.revoke | admin | AdminMemberBenefitsService | AuditLog<br/>BenefitGrant<br/>EndUser |
| GET | `/api/v1/admin/member-benefits/users` | AdminMemberBenefitsController.searchUsersByUrl | admin | — | — |
| POST | `/api/v1/admin/member-benefits/users/search` | AdminMemberBenefitsController.searchUsers | admin | AdminMemberBenefitsService | AuditLog<br/>BenefitGrant<br/>EndUser |

## `services/api/src/member-benefits/member-benefits.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/benefits` | MemberBenefitsController.list | — | — | — |
| GET | `/api/v1/me/benefits/redemptions` | MemberBenefitsController.listRedemptions | — | — | — |

## `services/api/src/member-favorites/member-favorites.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/favorites` | MemberFavoritesController.list | — | — | — |
| POST | `/api/v1/me/favorites` | MemberFavoritesController.add | — | MemberFavoritesService | Favorite<br/>Job<br/>JobFair<br/>PolicyPost |
| DELETE | `/api/v1/me/favorites/:targetType/:targetId` | MemberFavoritesController.remove | — | — | — |

## `services/api/src/member-feedback/admin-member-feedback.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/feedback` | AdminMemberFeedbackController.list | admin | — | — |
| GET | `/api/v1/admin/feedback/:id` | AdminMemberFeedbackController.get | admin | MemberFeedbackService | AuditLog<br/>BroadcastReadState<br/>FeedbackReply<br/>FeedbackTicket<br/>MemberNotification<br/>PrintTask<br/>SystemBroadcast |
| POST | `/api/v1/admin/feedback/:id/contact-phone` | AdminMemberFeedbackController.revealContactPhone | admin | — | — |
| POST | `/api/v1/admin/feedback/:id/replies` | AdminMemberFeedbackController.reply | admin | MemberFeedbackService | AuditLog<br/>BroadcastReadState<br/>FeedbackReply<br/>FeedbackTicket<br/>MemberNotification<br/>PrintTask<br/>SystemBroadcast |
| PATCH | `/api/v1/admin/feedback/:id/status` | AdminMemberFeedbackController.status | admin | MemberFeedbackService | AuditLog<br/>BroadcastReadState<br/>FeedbackReply<br/>FeedbackTicket<br/>MemberNotification<br/>PrintTask<br/>SystemBroadcast |

## `services/api/src/member-feedback/kiosk-feedback.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/kiosk/feedback` | KioskFeedbackController.submit | — | KioskFeedbackService | FeedbackTicket<br/>PrintTask<br/>ScanTask<br/>Terminal |

## `services/api/src/member-feedback/member-feedback.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/feedback` | MemberFeedbackController.list | — | MemberFeedbackService | AuditLog<br/>BroadcastReadState<br/>FeedbackReply<br/>FeedbackTicket<br/>MemberNotification<br/>PrintTask<br/>SystemBroadcast |
| POST | `/api/v1/me/feedback` | MemberFeedbackController.create | — | MemberFeedbackService | AuditLog<br/>BroadcastReadState<br/>FeedbackReply<br/>FeedbackTicket<br/>MemberNotification<br/>PrintTask<br/>SystemBroadcast |
| GET | `/api/v1/me/feedback/:id` | MemberFeedbackController.get | — | MemberFeedbackService | AuditLog<br/>BroadcastReadState<br/>FeedbackReply<br/>FeedbackTicket<br/>MemberNotification<br/>PrintTask<br/>SystemBroadcast |
| PATCH | `/api/v1/me/feedback/:id/close` | MemberFeedbackController.close | — | MemberFeedbackService | AuditLog<br/>BroadcastReadState<br/>FeedbackReply<br/>FeedbackTicket<br/>MemberNotification<br/>PrintTask<br/>SystemBroadcast |
| POST | `/api/v1/me/feedback/:id/replies` | MemberFeedbackController.reply | — | MemberFeedbackService | AuditLog<br/>BroadcastReadState<br/>FeedbackReply<br/>FeedbackTicket<br/>MemberNotification<br/>PrintTask<br/>SystemBroadcast |

## `services/api/src/member-notifications/admin-member-notifications.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/notifications/broadcasts` | AdminMemberNotificationsController.listBroadcasts | admin | — | — |
| POST | `/api/v1/admin/notifications/broadcasts` | AdminMemberNotificationsController.createBroadcast | admin | MemberNotificationsService | AuditLog<br/>BroadcastReadState<br/>MemberNotification<br/>SystemBroadcast |
| DELETE | `/api/v1/admin/notifications/broadcasts/:id` | AdminMemberNotificationsController.deleteBroadcast | admin | — | — |

## `services/api/src/member-notifications/member-notifications.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/notifications` | MemberNotificationsController.list | — | MemberNotificationsService | AuditLog<br/>BroadcastReadState<br/>MemberNotification<br/>SystemBroadcast |
| DELETE | `/api/v1/me/notifications/:kind/:id` | MemberNotificationsController.remove | — | — | — |
| PATCH | `/api/v1/me/notifications/:kind/:id/read` | MemberNotificationsController.read | — | MemberNotificationsService | AuditLog<br/>BroadcastReadState<br/>MemberNotification<br/>SystemBroadcast |
| PATCH | `/api/v1/me/notifications/read-all` | MemberNotificationsController.readAll | — | — | — |

## `services/api/src/member-print-orders/member-print-orders.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/print-orders` | MemberPrintOrdersController.list | — | — | — |
| GET | `/api/v1/me/print-orders` | MemberPrintOrdersController.list | — | MemberPrintOrdersService | InvoiceRequest<br/>Order<br/>PrintTask<br/>Terminal |
| POST | `/api/v1/me/print-orders` | MemberPrintOrdersController.create | — | MemberPrintOrderCreateService | AuditLog<br/>FileObject<br/>Order<br/>OrderSubmissionLedger<br/>Terminal<br/>TerminalCapability |
| GET | `/api/v1/me/print-orders/:orderId` | MemberPrintOrdersController.detail | — | MemberPrintOrderCreateService | AuditLog<br/>FileObject<br/>Order<br/>OrderSubmissionLedger<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/me/print-orders/:orderId/cancel` | MemberPrintOrdersController.cancel | — | MemberPrintOrderCreateService | AuditLog<br/>FileObject<br/>Order<br/>OrderSubmissionLedger<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/me/print-orders/:orderId/claim-here` | MemberPrintOrdersController.claimHere | — | MemberOrderClaimHereService | FileObject<br/>Order<br/>OrderItem<br/>PrintTask<br/>Terminal |
| POST | `/api/v1/me/print-orders/:orderId/reissue-pickup-code` | MemberPrintOrdersController.reissuePickupCode | — | PickupCodeReissueService | AuditLog<br/>FileObject<br/>Order<br/>Terminal |
| GET | `/api/v1/me/print-orders/cloud` | MemberPrintOrdersController.listCloud | — | MemberPrintOrderCreateService | AuditLog<br/>FileObject<br/>Order<br/>OrderSubmissionLedger<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/me/print-orders/submissions/resolve` | MemberPrintOrdersController.resolveSubmissions | — | MemberPrintOrderCreateService | AuditLog<br/>FileObject<br/>Order<br/>OrderSubmissionLedger<br/>Terminal<br/>TerminalCapability |
| GET | `/api/v1/me/print-orders/timeline` | MemberPrintOrdersController.listTimeline | — | MemberOrderTimelineService | FileObject<br/>InvoiceRequest<br/>Order<br/>PrintTask<br/>Terminal |

## `services/api/src/member-print-orders/package-orders.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/orders/package` | PackageOrdersController.list | — | PackageOrderService | AuditLog<br/>FileObject<br/>Order<br/>OrderSubmissionLedger<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/orders/package` | PackageOrdersController.create | — | PackageOrderService | AuditLog<br/>FileObject<br/>Order<br/>OrderSubmissionLedger<br/>Terminal<br/>TerminalCapability |
| GET | `/api/v1/orders/package/:id` | PackageOrdersController.detail | — | PackageOrderService | AuditLog<br/>FileObject<br/>Order<br/>OrderSubmissionLedger<br/>Terminal<br/>TerminalCapability |

## `services/api/src/member-privacy/admin-member-privacy.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/member-privacy/data-requests` | AdminMemberPrivacyController.list | admin | MemberDataRequestService | AuditLog<br/>EndUser<br/>UserAiConsent<br/>UserDataRequest |
| POST | `/api/v1/admin/member-privacy/data-requests/:id/reject` | AdminMemberPrivacyController.reject | admin | MemberDataRequestService | AuditLog<br/>EndUser<br/>UserAiConsent<br/>UserDataRequest |
| POST | `/api/v1/admin/member-privacy/data-requests/:id/retry` | AdminMemberPrivacyController.retry | admin | MemberDataRequestService | AuditLog<br/>EndUser<br/>UserAiConsent<br/>UserDataRequest |

## `services/api/src/member-privacy/member-data-export.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/member/data-exports/:id/content` | MemberDataExportController.download | — | MemberDataExportDownloadService | AuditLog<br/>EndUser<br/>FileObject<br/>UserDataRequest |

## `services/api/src/member-privacy/member-privacy.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/ai-consents` | MemberPrivacyController.list | — | — | — |
| POST | `/api/v1/me/ai-consents` | MemberPrivacyController.grantConsent | — | MemberPrivacyService | ContractReviewTask<br/>UserAiConsent |
| POST | `/api/v1/me/ai-consents` | MemberPrivacyController.create | — | — | — |
| POST | `/api/v1/me/ai-consents/:id/cancel` | MemberPrivacyController.cancel | — | — | — |
| POST | `/api/v1/me/ai-consents/:id/download-authorizations` | MemberPrivacyController.authorizeDownload | — | — | — |
| POST | `/api/v1/me/ai-consents/:scope/revoke` | MemberPrivacyController.revokeConsent | — | MemberPrivacyService | ContractReviewTask<br/>UserAiConsent |
| GET | `/api/v1/me/ai-consents/status` | MemberPrivacyController.getConsentStatus | — | MemberPrivacyService | ContractReviewTask<br/>UserAiConsent |

## `services/api/src/miniapp-code/miniapp-code.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/miniapp/code` | MiniappCodeController.create | — | — | — |
| POST | `/api/v1/miniapp/code/capabilities` | MiniappCodeController.capabilities | — | — | — |

## `services/api/src/miniapp-code/miniapp-org-entry.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/partner/miniapp-entry` | MiniappOrgEntryController.getPartnerEntry | partner | — | — |
| POST | `/api/v1/partner/miniapp-entry-code` | MiniappOrgEntryController.generatePartnerEntryCode | partner | — | — |
| GET | `/api/v1/public/miniapp-org-entry` | MiniappOrgEntryController.getPublicEntry | — | — | — |

## `services/api/src/mock-interview/mock-interview.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/mock-interviews` | CreateInterviewDto.list | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| POST | `/api/v1/mock-interviews` | CreateInterviewDto.create | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| DELETE | `/api/v1/mock-interviews/:id` | CreateInterviewDto.remove | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| GET | `/api/v1/mock-interviews/:id` | CreateInterviewDto.get | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| POST | `/api/v1/mock-interviews/:id/answer` | CreateInterviewDto.answer | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| POST | `/api/v1/mock-interviews/:id/end` | CreateInterviewDto.end | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| POST | `/api/v1/mock-interviews/:id/practice-sheet` | CreateInterviewDto.practiceSheet | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| GET | `/api/v1/mock-interviews/:id/report` | CreateInterviewDto.report | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| POST | `/api/v1/mock-interviews/:id/report/print` | CreateInterviewDto.print | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| POST | `/api/v1/mock-interviews/:id/start` | CreateInterviewDto.start | — | MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| POST | `/api/v1/mock-interviews/:id/transcribe` | CreateInterviewDto.transcribe | — | AiLogService<br/>AsrService<br/>MockInterviewService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| POST | `/api/v1/mock-interviews/:id/transcript/print` | CreateInterviewDto.printTranscript | — | InterviewTranscriptPrintService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask |
| POST | `/api/v1/mock-interviews/:id/turns/:idx/audio` | CreateInterviewDto.questionAudio | — | AiLogService<br/>MockInterviewService<br/>TtsService | AiQuotaDaily<br/>AiQuotaReservation<br/>AiServiceLog<br/>AuditLog<br/>BenefitGrant<br/>ContractReviewTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PrintTask<br/>RedemptionRecord<br/>ServiceOrder<br/>UserAiConsent |
| GET | `/api/v1/mock-interviews/availability` | CreateInterviewDto.availability | — | — | — |
| GET | `/api/v1/mock-interviews/capabilities/voice` | CreateInterviewDto.voiceCapability | — | — | — |

## `services/api/src/notifications/notifications.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/notifications` | NotificationsController.findAll | — | — | — |
| PATCH | `/api/v1/kiosk/notifications/:id/read` | NotificationsController.markRead | — | — | — |

## `services/api/src/official-channels/official-channels.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/orgs/:id/official-channels` | OfficialChannelsController.listForAdmin | admin | OfficialChannelsService | AuditLog<br/>OnlinePlatformDirectory<br/>Organization<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold<br/>Terminal |
| GET | `/api/v1/admin/orgs/:id/verified-official-domains` | OfficialChannelsController.listDomains | admin | OfficialChannelsService | AuditLog<br/>OnlinePlatformDirectory<br/>Organization<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold<br/>Terminal |
| PUT | `/api/v1/admin/orgs/:id/verified-official-domains` | OfficialChannelsController.replaceDomains | admin | OfficialChannelsService | AuditLog<br/>OnlinePlatformDirectory<br/>Organization<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold<br/>Terminal |
| GET | `/api/v1/partner/official-channels` | OfficialChannelsController.listOwn | partner | OfficialChannelsService | AuditLog<br/>OnlinePlatformDirectory<br/>Organization<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold<br/>Terminal |
| POST | `/api/v1/partner/official-channels` | OfficialChannelsController.create | partner | OfficialChannelsService | AuditLog<br/>OnlinePlatformDirectory<br/>Organization<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold<br/>Terminal |
| DELETE | `/api/v1/partner/official-channels/:id` | OfficialChannelsController.archive | partner | OfficialChannelsService | AuditLog<br/>OnlinePlatformDirectory<br/>Organization<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold<br/>Terminal |
| PATCH | `/api/v1/partner/official-channels/:id` | OfficialChannelsController.update | partner | OfficialChannelsService | AuditLog<br/>OnlinePlatformDirectory<br/>Organization<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold<br/>Terminal |
| GET | `/api/v1/terminals/:terminalId/official-channels` | OfficialChannelsController.listForTerminal | admin | OfficialChannelsService | AuditLog<br/>OnlinePlatformDirectory<br/>Organization<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold<br/>Terminal |

## `services/api/src/offline-agencies/admin-offline-agencies.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/offline-agencies` | AdminOfflineAgenciesController.findAll | admin | OfflineAgenciesService | OfflineAgency<br/>OfflineJob |
| POST | `/api/v1/admin/offline-agencies` | AdminOfflineAgenciesController.create | admin | AuditService<br/>OfflineAgenciesService | AuditLog<br/>OfflineAgency<br/>OfflineJob |
| DELETE | `/api/v1/admin/offline-agencies/:id` | AdminOfflineAgenciesController.remove | admin | AuditService<br/>OfflineAgenciesService | AuditLog<br/>OfflineAgency<br/>OfflineJob |
| GET | `/api/v1/admin/offline-agencies/:id` | AdminOfflineAgenciesController.findOne | admin | OfflineAgenciesService | OfflineAgency<br/>OfflineJob |
| PUT | `/api/v1/admin/offline-agencies/:id` | AdminOfflineAgenciesController.update | admin | AuditService<br/>OfflineAgenciesService | AuditLog<br/>OfflineAgency<br/>OfflineJob |
| GET | `/api/v1/admin/offline-agencies/:id/jobs` | AdminOfflineAgenciesController.getJobs | admin | OfflineAgenciesService | OfflineAgency<br/>OfflineJob |
| POST | `/api/v1/admin/offline-agencies/:id/jobs` | AdminOfflineAgenciesController.createJob | admin | AuditService<br/>OfflineAgenciesService | AuditLog<br/>OfflineAgency<br/>OfflineJob |
| DELETE | `/api/v1/admin/offline-agencies/:id/jobs/:jobId` | AdminOfflineAgenciesController.deleteJob | admin | AuditService<br/>OfflineAgenciesService | AuditLog<br/>OfflineAgency<br/>OfflineJob |
| PUT | `/api/v1/admin/offline-agencies/:id/jobs/:jobId` | AdminOfflineAgenciesController.updateJob | admin | AuditService<br/>OfflineAgenciesService | AuditLog<br/>OfflineAgency<br/>OfflineJob |
| PATCH | `/api/v1/admin/offline-agencies/:id/publish` | AdminOfflineAgenciesController.publish | admin | AuditService<br/>OfflineAgenciesService | AuditLog<br/>OfflineAgency<br/>OfflineJob |
| PATCH | `/api/v1/admin/offline-agencies/:id/review` | AdminOfflineAgenciesController.review | admin | AuditService<br/>OfflineAgenciesService | AuditLog<br/>OfflineAgency<br/>OfflineJob |

## `services/api/src/offline-agencies/kiosk-offline-jobs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/offline-jobs/:id` | KioskOfflineJobsController.findOne | — | KioskJobBoardService<br/>OfflineAgenciesService | KioskJobBoardConfig<br/>OfflineAgency<br/>OfflineJob<br/>Terminal |

## `services/api/src/offline-agencies/offline-agencies.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/offline-agencies` | OfflineAgenciesController.findAll | — | OfflineAgenciesService | OfflineAgency<br/>OfflineJob |
| GET | `/api/v1/kiosk/offline-agencies/:id` | OfflineAgenciesController.findOne | — | KioskJobBoardService<br/>OfflineAgenciesService | KioskJobBoardConfig<br/>OfflineAgency<br/>OfflineJob<br/>Terminal |
| GET | `/api/v1/kiosk/offline-agencies/:id/jobs` | OfflineAgenciesController.findJobsByAgency | — | KioskJobBoardService<br/>OfflineAgenciesService | KioskJobBoardConfig<br/>OfflineAgency<br/>OfflineJob<br/>Terminal |

## `services/api/src/orgs/admin-orgs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/orgs` | AdminOrgsController.listOrgs | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/admin/orgs` | AdminOrgsController.createOrg | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| GET | `/api/v1/admin/orgs/:id` | AdminOrgsController.getOrgDetail | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| PATCH | `/api/v1/admin/orgs/:id` | AdminOrgsController.updateOrg | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/admin/orgs/:id/accounts` | AdminOrgsController.createAccount | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/admin/orgs/:id/accounts/:accountId/contact-phone` | AdminOrgsController.registerContactPhone | admin | PartnerContactPhoneRegistrationService | AuditLog<br/>Organization<br/>User |
| PUT | `/api/v1/admin/orgs/:id/accounts/:accountId/email` | AdminOrgsController.bindAccountEmail | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| PATCH | `/api/v1/admin/orgs/:id/accounts/:accountId/password` | AdminOrgsController.resetAccountPassword | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| PATCH | `/api/v1/admin/orgs/:id/accounts/:accountId/status` | AdminOrgsController.setAccountStatus | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| GET | `/api/v1/admin/orgs/:id/content-trust` | AdminOrgsController.getContentTrust | admin | AdminOrgContentTrustService | AuditLog<br/>Organization |
| PATCH | `/api/v1/admin/orgs/:id/content-trust` | AdminOrgsController.setContentTrust | admin | AdminOrgContentTrustService | AuditLog<br/>Organization |
| PATCH | `/api/v1/admin/orgs/:id/status` | AdminOrgsController.setOrgStatus | admin | AdminOrgsService | AuditLog<br/>Organization<br/>User |

## `services/api/src/orgs/partner-account-action.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| DELETE | `/api/v1/admin/orgs/:orgId/accounts/:accountId` | PartnerAccountActionController.deleteAccount | admin | PartnerAccountActionService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/admin/orgs/:orgId/accounts/:accountId/action-challenges` | PartnerAccountActionController.createChallenge | admin | PartnerAccountActionService | AuditLog<br/>Organization<br/>User |
| DELETE | `/api/v1/admin/orgs/:orgId/accounts/:accountId/action-challenges/:challengeId` | PartnerAccountActionController.cancelChallenge | admin | PartnerAccountActionService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/admin/orgs/:orgId/accounts/:accountId/action-challenges/:challengeId/verify` | PartnerAccountActionController.verifyChallenge | admin | PartnerAccountActionService | AuditLog<br/>Organization<br/>User |
| DELETE | `/api/v1/admin/orgs/:orgId/accounts/:accountId/action-tickets/current` | PartnerAccountActionController.revokeActionTicket | admin | PartnerAccountActionService | AuditLog<br/>Organization<br/>User |
| DELETE | `/api/v1/admin/orgs/:orgId/accounts/:accountId/phone-rebind/current` | PartnerAccountActionController.revokeRebindTicket | admin | PartnerPhoneRebindService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/admin/orgs/:orgId/accounts/:accountId/phone-rebind/resend-new` | PartnerAccountActionController.resendNewPhone | admin | PartnerPhoneRebindService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/admin/orgs/:orgId/accounts/:accountId/phone-rebind/start` | PartnerAccountActionController.startPhoneRebind | admin | PartnerPhoneRebindService | AuditLog<br/>Organization<br/>User |
| POST | `/api/v1/admin/orgs/:orgId/accounts/:accountId/phone-rebind/verify` | PartnerAccountActionController.verifyNewPhone | admin | PartnerPhoneRebindService | AuditLog<br/>Organization<br/>User |

## `services/api/src/orgs/partner-org.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/partner/profile` | UpdateOwnOrgProfileDto.getProfile | partner | AdminOrgsService | AuditLog<br/>Organization<br/>User |
| PUT | `/api/v1/partner/profile` | UpdateOwnOrgProfileDto.updateProfile | partner | AdminOrgsService | AuditLog<br/>Organization<br/>User |

## `services/api/src/orgs/partner-stats.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/partner/stats` | PartnerStatsQueryDto.getStats | partner | PartnerStatsService | CompanyProfile<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PlatformSetting<br/>PolicyPost<br/>PrintTask<br/>ScanTask<br/>SyncLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat<br/>TerminalServicePrice |
| GET | `/api/v1/partner/terminal-operations` | PartnerStatsQueryDto.getTerminalOperations | partner | PartnerStatsService | CompanyProfile<br/>Job<br/>JobFair<br/>JobSource<br/>Organization<br/>PlatformSetting<br/>PolicyPost<br/>PrintTask<br/>ScanTask<br/>SyncLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat<br/>TerminalServicePrice |

## `services/api/src/payment/admin-billing.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/billing/personal-charge` | AdminBillingController.getPersonalCharge | admin | AdminBillingService | AuditLog<br/>PlatformSetting<br/>PriceConfig<br/>Terminal<br/>TerminalServicePrice |
| PUT | `/api/v1/admin/billing/personal-charge` | AdminBillingController.setPersonalCharge | admin | AdminBillingService | AuditLog<br/>PlatformSetting<br/>PriceConfig<br/>Terminal<br/>TerminalServicePrice |
| GET | `/api/v1/admin/billing/price-config` | AdminBillingController.list | admin | AdminBillingService | AuditLog<br/>PlatformSetting<br/>PriceConfig<br/>Terminal<br/>TerminalServicePrice |
| PUT | `/api/v1/admin/billing/price-config/:serviceKey` | AdminBillingController.update | admin | AdminBillingService | AuditLog<br/>PlatformSetting<br/>PriceConfig<br/>Terminal<br/>TerminalServicePrice |
| GET | `/api/v1/admin/billing/reconciliation` | AdminBillingController.reconcile | admin | ReconciliationService | AuditLog<br/>Order<br/>PaymentAttempt<br/>Refund |

## `services/api/src/payment/admin-order-actions.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/orders/:id/mark-paid` | AdminOrderActionsController.markPaid | admin | OrderStatusService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem |
| POST | `/api/v1/admin/orders/:id/print-return/close` | AdminOrderActionsController.closeHeldOrder | admin | — | — |
| POST | `/api/v1/admin/orders/:id/print-return/confirm-refunded` | AdminOrderActionsController.confirmRefunded | admin | — | — |
| POST | `/api/v1/admin/orders/:id/print-return/query-channel` | AdminOrderActionsController.queryPrintReturnChannel | admin | — | — |
| POST | `/api/v1/admin/orders/:id/print-return/register-channel-result` | AdminOrderActionsController.registerChannelResult | admin | — | — |
| POST | `/api/v1/admin/orders/:id/print-return/release-paper` | AdminOrderActionsController.releasePaper | admin | — | — |
| POST | `/api/v1/admin/orders/:id/refund` | AdminOrderActionsController.refund | admin | RefundService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>Refund<br/>ServiceOrder<br/>Terminal |
| POST | `/api/v1/admin/orders/:id/refund-after-paper-check` | AdminOrderActionsController.refundAfterPaperCheck | admin | RefundService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>Refund<br/>ServiceOrder<br/>Terminal |

## `services/api/src/payment/member-service-order.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/me/service-orders` | ListMemberServiceOrdersQueryDto.list | — | MemberServiceOrderService | InvoiceRequest<br/>ServiceOrder |

## `services/api/src/payment/order-quote.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/orders/quote` | OrderQuoteController.quote | — | OrderQuoteService | FileObject<br/>PriceConfig<br/>Terminal<br/>TerminalCapability |

## `services/api/src/payment/payment.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/orders/:id/code-pay` | PaymentController.createCodePayAttempt | — | OnlinePaymentService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>PrintTaskStatusLog<br/>Refund<br/>ServiceOrder |
| POST | `/api/v1/orders/:id/pay` | PaymentController.createPayAttempt | — | OnlinePaymentService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>PrintTaskStatusLog<br/>Refund<br/>ServiceOrder |
| GET | `/api/v1/orders/:id/pay-status` | PaymentController.getPayStatus | — | OnlinePaymentService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>PrintTaskStatusLog<br/>Refund<br/>ServiceOrder |
| POST | `/api/v1/orders/:id/pay/abandon` | PaymentController.abandonPayAttempt | — | — | — |
| POST | `/api/v1/orders/:id/pay/reconcile` | PaymentController.reconcile | — | OnlinePaymentService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>PrintTaskStatusLog<br/>Refund<br/>ServiceOrder |
| POST | `/api/v1/payment/callback/:channel` | PaymentController.callback | — | — | — |
| GET | `/api/v1/payment/channels` | PaymentController.getChannels | — | OnlinePaymentService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>PrintTaskStatusLog<br/>Refund<br/>ServiceOrder |
| POST | `/api/v1/payment/sandbox/simulate` | PaymentController.simulate | — | OnlinePaymentService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>PrintTaskStatusLog<br/>Refund<br/>ServiceOrder |
| POST | `/api/v1/payment/wechat/refund-notify` | PaymentController.wechatRefundNotify | — | RefundService | AuditLog<br/>Order<br/>PaymentAttempt<br/>PrintTask<br/>Refund<br/>ServiceOrder<br/>Terminal |
| GET | `/api/v1/print/price-config` | PaymentController.getPrintPriceConfig | — | PricingService | PlatformSetting<br/>PriceConfig<br/>Terminal |

## `services/api/src/payment/service-order-admin.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/orders/:id/refund-service` | ServiceOrderAdminController.refund | admin | ServiceOrderService | AiResumeResult<br/>AuditLog<br/>KioskSession<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PlatformSetting<br/>ScanTask<br/>ServiceOrder<br/>Terminal |
| POST | `/api/v1/admin/orders/:id/retry-service-refund` | ServiceOrderAdminController.retry | admin | ServiceOrderService | AiResumeResult<br/>AuditLog<br/>KioskSession<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PlatformSetting<br/>ScanTask<br/>ServiceOrder<br/>Terminal |

## `services/api/src/payment/service-order-sandbox.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/payment/sandbox/simulate-service-order` | SimulateServiceOrderDto.simulate | — | — | — |

## `services/api/src/payment/service-order.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/kiosk/service-orders` | ServiceOrderController.create | — | ServiceOrderService | AiResumeResult<br/>AuditLog<br/>KioskSession<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PlatformSetting<br/>ScanTask<br/>ServiceOrder<br/>Terminal |
| GET | `/api/v1/kiosk/service-orders/:id` | ServiceOrderController.get | — | ServiceOrderService | AiResumeResult<br/>AuditLog<br/>KioskSession<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PlatformSetting<br/>ScanTask<br/>ServiceOrder<br/>Terminal |
| POST | `/api/v1/kiosk/service-orders/:id/close` | ServiceOrderController.close | — | ServiceOrderService | AiResumeResult<br/>AuditLog<br/>KioskSession<br/>MockInterviewReport<br/>MockInterviewSession<br/>MockInterviewTurn<br/>PlatformSetting<br/>ScanTask<br/>ServiceOrder<br/>Terminal |

## `services/api/src/policies/policies.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/policy-sources` | PoliciesController.getPolicySources | admin | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| GET | `/api/v1/admin/policy-sources/:id/eligibility-rules` | PoliciesController.getAdminEligibilityRules | admin | PolicyEligibilityService | AuditLog<br/>PolicyEligibilityRule<br/>PolicyPost |
| PATCH | `/api/v1/admin/policy-sources/:id/publish` | PoliciesController.publishPolicy | admin | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| PATCH | `/api/v1/admin/policy-sources/:id/review` | PoliciesController.reviewPolicy | admin | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| GET | `/api/v1/partner/policies` | PoliciesController.getPartnerPolicies | partner | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| POST | `/api/v1/partner/policies` | PoliciesController.createPartnerPolicy | partner | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| DELETE | `/api/v1/partner/policies/:id` | PoliciesController.deletePartnerPolicy | partner | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| PATCH | `/api/v1/partner/policies/:id` | PoliciesController.updatePartnerPolicy | partner | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| POST | `/api/v1/partner/policies/:id/eligibility-preview` | PoliciesController.previewPartnerEligibility | partner | PolicyEligibilityService | AuditLog<br/>PolicyEligibilityRule<br/>PolicyPost |
| GET | `/api/v1/partner/policies/:id/eligibility-rules` | PoliciesController.getPartnerEligibilityRules | partner | PolicyEligibilityService | AuditLog<br/>PolicyEligibilityRule<br/>PolicyPost |
| PUT | `/api/v1/partner/policies/:id/eligibility-rules` | PoliciesController.replacePartnerEligibilityRules | partner | PolicyEligibilityService | AuditLog<br/>PolicyEligibilityRule<br/>PolicyPost |
| PATCH | `/api/v1/partner/policies/:id/publish` | PoliciesController.unpublishPartnerPolicy | partner | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| PATCH | `/api/v1/partner/policies/:id/release` | PoliciesController.releasePartnerPolicy | partner | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| POST | `/api/v1/partner/policies/:id/release-with-save` | PoliciesController.releaseExistingWithSave | partner | — | — |
| PATCH | `/api/v1/partner/policies/:id/review` | PoliciesController.reviewPartnerPolicy | partner | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| POST | `/api/v1/partner/policies/draft-check` | PoliciesController.previewPolicyDraft | partner | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| POST | `/api/v1/partner/policies/release-with-save` | PoliciesController.releaseWithSave | partner | — | — |
| GET | `/api/v1/policies` | PoliciesController.getPolicies | — | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| GET | `/api/v1/policies/:id` | PoliciesController.getPublishedPolicy | — | PoliciesService | AuditLog<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentEmergencyHold |
| POST | `/api/v1/policies/eligibility-check` | PoliciesController.checkEligibility | — | PolicyEligibilityService | AuditLog<br/>PolicyEligibilityRule<br/>PolicyPost |
| GET | `/api/v1/policies/eligibility-questions` | PoliciesController.getEligibilityQuestions | — | PolicyEligibilityService | AuditLog<br/>PolicyEligibilityRule<br/>PolicyPost |

## `services/api/src/policies/policy-checklist.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/policies/:id/checklist` | PolicyChecklistController.generate | — | PolicyChecklistService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>KioskJobBoardConfig<br/>PolicyPost<br/>PrintTask<br/>Terminal |

## `services/api/src/print-conversion/print-conversion.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/print/convert/images-to-pdf` | PrintConversionController.imagesToPdf | — | PrintConversionService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>Terminal<br/>TerminalCapability |

## `services/api/src/print-jobs/admin-print-jobs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/print-jobs/:id/abandon` | AdminPrintJobsController.abandonPending | admin | AdminPrintJobsAbandonService | AuditLog<br/>Order<br/>PrintTask<br/>PrintTaskStatusLog<br/>User |
| POST | `/api/v1/admin/print-jobs/:id/verify-outcome` | AdminPrintJobsController.verifyOutcome | admin | — | — |

## `services/api/src/print-jobs/free-print-quota.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/print-quota` | KioskPrintQuotaController.get | — | FreePrintQuotaService | AuditLog<br/>PlatformSetting<br/>Terminal |
| GET | `/api/v1/kiosk/print-quota` | KioskPrintQuotaController.get | — | FreePrintQuotaService | AuditLog<br/>PlatformSetting<br/>Terminal |
| PUT | `/api/v1/kiosk/print-quota` | KioskPrintQuotaController.update | — | FreePrintQuotaService | AuditLog<br/>PlatformSetting<br/>Terminal |

## `services/api/src/print-jobs/print-jobs.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/print/jobs` | PrintJobsController.create | — | PrintJobsService | AuditLog<br/>CopyJob<br/>DocumentProcessTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>Order<br/>OrderItem<br/>PlatformSetting<br/>PriceConfig<br/>PrintTask<br/>PrintTaskStatusLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat |
| POST | `/api/v1/print/jobs/:orderId/release` | PrintJobsController.releasePickup | — | PickupOrderService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>PaymentAttempt<br/>PrintTask<br/>PrintTaskStatusLog<br/>Terminal<br/>TerminalCapability<br/>TerminalServicePrice |
| GET | `/api/v1/print/jobs/:taskId` | PrintJobsController.getStatus | — | PrintJobsService | AuditLog<br/>CopyJob<br/>DocumentProcessTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>Order<br/>OrderItem<br/>PlatformSetting<br/>PriceConfig<br/>PrintTask<br/>PrintTaskStatusLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat |
| POST | `/api/v1/print/jobs/:taskId/retry` | PrintJobsController.retryPaidFailedJob | — | PrintJobsService | AuditLog<br/>CopyJob<br/>DocumentProcessTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>Order<br/>OrderItem<br/>PlatformSetting<br/>PriceConfig<br/>PrintTask<br/>PrintTaskStatusLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat |
| POST | `/api/v1/print/jobs/:taskId/takeaway-url` | PrintJobsController.issueTakeawayUrl | — | PrintJobsService | AuditLog<br/>CopyJob<br/>DocumentProcessTask<br/>FairMaterialPrintBridge<br/>FileObject<br/>Order<br/>OrderItem<br/>PlatformSetting<br/>PriceConfig<br/>PrintTask<br/>PrintTaskStatusLog<br/>Terminal<br/>TerminalCapability<br/>TerminalHeartbeat |
| POST | `/api/v1/print/jobs/claim-pickup` | PrintJobsController.claimPickup | — | PickupOrderService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>PaymentAttempt<br/>PrintTask<br/>PrintTaskStatusLog<br/>Terminal<br/>TerminalCapability<br/>TerminalServicePrice |

## `services/api/src/print-jobs/print-queue-timeout.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/print-queue-timeout` | AdminPrintQueueTimeoutController.get | admin | — | — |
| PUT | `/api/v1/admin/print-queue-timeout` | AdminPrintQueueTimeoutController.update | admin | — | — |

## `services/api/src/print-sign/print-sign.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/print/sign/compose` | PrintSignController.compose | — | PrintSignService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/print/sign/inspect` | PrintSignController.inspect | — | PrintSignService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>Terminal<br/>TerminalCapability |

## `services/api/src/recruitment-content/admin-recruitment-content.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/recruitment-content/agency-profiles` | AdminRecruitmentContentController.listAgencyProfiles | admin | RecruitmentContentReadService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>OfflineAgencyBranch<br/>OfflineAgencyProfile<br/>OnlinePlatformDirectory<br/>Organization<br/>PrintTask<br/>QualificationRecord |
| GET | `/api/v1/admin/recruitment-content/agency-profiles/:profileId` | AdminRecruitmentContentController.getAgencyProfile | admin | RecruitmentContentReadService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>OfflineAgencyBranch<br/>OfflineAgencyProfile<br/>OnlinePlatformDirectory<br/>Organization<br/>PrintTask<br/>QualificationRecord |
| GET | `/api/v1/admin/recruitment-content/agency-profiles/:profileId/branches/:branchId` | AdminRecruitmentContentController.getAgencyBranch | admin | RecruitmentContentReadService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>OfflineAgencyBranch<br/>OfflineAgencyProfile<br/>OnlinePlatformDirectory<br/>Organization<br/>PrintTask<br/>QualificationRecord |
| GET | `/api/v1/admin/recruitment-content/organizations/:organizationId/qualifications` | AdminRecruitmentContentController.listQualifications | admin | RecruitmentContentReadService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>OfflineAgencyBranch<br/>OfflineAgencyProfile<br/>OnlinePlatformDirectory<br/>Organization<br/>PrintTask<br/>QualificationRecord |
| GET | `/api/v1/admin/recruitment-content/organizations/:organizationId/qualifications/:qualificationId` | AdminRecruitmentContentController.getQualification | admin | RecruitmentContentReadService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>OfflineAgencyBranch<br/>OfflineAgencyProfile<br/>OnlinePlatformDirectory<br/>Organization<br/>PrintTask<br/>QualificationRecord |
| GET | `/api/v1/admin/recruitment-content/organizations/:organizationId/qualifications/:qualificationId/evidence-access` | AdminRecruitmentContentController.getQualificationEvidence | admin | RecruitmentContentReadService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>OfflineAgencyBranch<br/>OfflineAgencyProfile<br/>OnlinePlatformDirectory<br/>Organization<br/>PrintTask<br/>QualificationRecord |
| GET | `/api/v1/admin/recruitment-content/platform-directories` | AdminRecruitmentContentController.listDirectories | admin | RecruitmentContentReadService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>OfflineAgencyBranch<br/>OfflineAgencyProfile<br/>OnlinePlatformDirectory<br/>Organization<br/>PrintTask<br/>QualificationRecord |
| GET | `/api/v1/admin/recruitment-content/platform-directories/:id` | AdminRecruitmentContentController.getDirectory | admin | RecruitmentContentReadService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>OfflineAgencyBranch<br/>OfflineAgencyProfile<br/>OnlinePlatformDirectory<br/>Organization<br/>PrintTask<br/>QualificationRecord |

## `services/api/src/recruitment-hosting/admin-recruitment-hosting.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/system/recruitment-hosting` | AdminRecruitmentHostingController.getRecruitmentHosting | admin | — | — |

## `services/api/src/recruitment-hosting/recruitment-emergency.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/recruitment-emergency/circuit-break` | EmergencyTakedownDto.circuitBreak | admin | RecruitmentEmergencyService | AuditLog<br/>CompanyProfile<br/>FairMaterial<br/>Job<br/>JobFair<br/>JobSource<br/>OfflineAgency<br/>OnlinePlatformDirectory<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold |
| POST | `/api/v1/admin/recruitment-emergency/takedown` | EmergencyTakedownDto.takedown | admin | RecruitmentEmergencyService | AuditLog<br/>CompanyProfile<br/>FairMaterial<br/>Job<br/>JobFair<br/>JobSource<br/>OfflineAgency<br/>OnlinePlatformDirectory<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold |
| GET | `/api/v1/partner/org-notices` | EmergencyTakedownDto.notices | partner | RecruitmentEmergencyService | AuditLog<br/>CompanyProfile<br/>FairMaterial<br/>Job<br/>JobFair<br/>JobSource<br/>OfflineAgency<br/>OnlinePlatformDirectory<br/>Organization<br/>PartnerOrgNotice<br/>PolicyPost<br/>RecruitmentCircuitBreak<br/>RecruitmentEmergencyHold |

## `services/api/src/scan-tasks/scan-device.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/scan/sessions/:id/device-settings` | ScanDeviceController.deviceSettings | — | ScanDeviceSessionsService | ScanTask<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/scan/sessions/:id/switch-to-panel` | ScanDeviceController.switchToPanel | — | ScanDeviceSessionsService | ScanTask<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/terminals/:terminalId/scan-tasks/:taskId/device-report` | ScanDeviceController.deviceReport | — | ScanDeviceSessionsService<br/>TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCapability<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |

## `services/api/src/scan-tasks/scan-tasks.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/scan/sessions` | ScanTasksController.create | — | ScanTasksService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>ScanTask<br/>Terminal<br/>TerminalCapability |
| DELETE | `/api/v1/scan/sessions/:id` | ScanTasksController.cancel | — | ScanTasksService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>ScanTask<br/>Terminal<br/>TerminalCapability |
| GET | `/api/v1/scan/sessions/:id` | ScanTasksController.status | — | ScanTasksService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>ScanTask<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/scan/sessions/:id/ack` | ScanTasksController.ack | — | ScanTasksService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>PrintTask<br/>ScanTask<br/>Terminal<br/>TerminalCapability |
| POST | `/api/v1/terminals/:terminalId/scan-sessions/deliver` | ScanTasksController.deliver | — | ScanTasksService<br/>TerminalsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCapability<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| GET | `/api/v1/terminals/:terminalId/scan-tasks/current-lease` | ScanTasksController.getLease | — | ScanTasksService<br/>TerminalsService | AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCapability<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |

## `services/api/src/screensaver/screensaver.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/kiosk/screensaver-content` | ScreensaverController.findAll | — | — | — |

## `services/api/src/smart-campus/smart-campus.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/smart-campus/terminals` | SmartCampusController.listTerminals | admin | SmartCampusService | Organization<br/>Terminal<br/>TerminalSmartCampusConfig<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| GET | `/api/v1/admin/terminals/:terminalId/smart-campus-config` | SmartCampusController.getConfig | admin | SmartCampusService | Organization<br/>Terminal<br/>TerminalSmartCampusConfig<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| PUT | `/api/v1/admin/terminals/:terminalId/smart-campus-config` | SmartCampusController.saveConfig | admin | AuditService<br/>SmartCampusService | AuditLog<br/>Organization<br/>Terminal<br/>TerminalSmartCampusConfig<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| GET | `/api/v1/partner/smart-campus/terminals` | SmartCampusController.listPartnerTerminals | partner | SmartCampusService | Organization<br/>Terminal<br/>TerminalSmartCampusConfig<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| PUT | `/api/v1/partner/smart-campus/terminals/:terminalId/config` | SmartCampusController.savePartnerConfig | partner | AuditService<br/>SmartCampusService | AuditLog<br/>Organization<br/>Terminal<br/>TerminalSmartCampusConfig<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| GET | `/api/v1/terminals/:terminalId/smart-campus` | SmartCampusController.getKioskConfig | admin | SmartCampusService | Organization<br/>Terminal<br/>TerminalSmartCampusConfig<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |

## `services/api/src/support-contact/support-contact.admin.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/support-contact` | SupportContactAdminController.get | admin | SupportContactService | AuditLog<br/>PlatformSetting<br/>Terminal |
| PUT | `/api/v1/admin/support-contact` | SupportContactAdminController.update | admin | SupportContactService | AuditLog<br/>PlatformSetting<br/>Terminal |

## `services/api/src/support-contact/support-contact.public.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/public/support-contact` | SupportContactPublicController.get | — | SupportContactService | AuditLog<br/>PlatformSetting<br/>Terminal |

## `services/api/src/sync/sync.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/sync/webhook` | SyncController.webhook | — | — | — |

## `services/api/src/terminals/admin-kiosk-job-board.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/kiosk-job-board` | AdminKioskJobBoardController.getGlobal | admin | KioskJobBoardService | KioskJobBoardConfig<br/>Terminal |
| PUT | `/api/v1/admin/kiosk-job-board` | AdminKioskJobBoardController.saveGlobal | admin | AuditService<br/>KioskJobBoardService | AuditLog<br/>KioskJobBoardConfig<br/>Terminal |
| GET | `/api/v1/admin/terminals/:terminalId/job-board-config` | AdminKioskJobBoardController.getTerminal | admin | KioskJobBoardService | KioskJobBoardConfig<br/>Terminal |
| PUT | `/api/v1/admin/terminals/:terminalId/job-board-config` | AdminKioskJobBoardController.saveTerminal | admin | AuditService<br/>KioskJobBoardService | AuditLog<br/>KioskJobBoardConfig<br/>Terminal |

## `services/api/src/terminals/admin-printers.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/printers` | AdminPrintersController.list | admin | AdminPrinterOutputService<br/>TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |

## `services/api/src/terminals/admin-release-observation.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/release-observation-plans` | AdminReleaseObservationController.list | admin | ReleaseObservationService | ActiveReleaseObservationAssignment<br/>AgentReleaseArtifact<br/>AgentReleasePlan<br/>AgentReleaseTarget<br/>AuditLog<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalReleaseObservation |
| POST | `/api/v1/admin/release-observation-plans` | AdminReleaseObservationController.create | admin | ReleaseObservationService | ActiveReleaseObservationAssignment<br/>AgentReleaseArtifact<br/>AgentReleasePlan<br/>AgentReleaseTarget<br/>AuditLog<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalReleaseObservation |
| PATCH | `/api/v1/admin/release-observation-plans/:planId` | AdminReleaseObservationController.update | admin | ReleaseObservationService | ActiveReleaseObservationAssignment<br/>AgentReleaseArtifact<br/>AgentReleasePlan<br/>AgentReleaseTarget<br/>AuditLog<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalReleaseObservation |

## `services/api/src/terminals/admin-terminal-batch.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/admin/terminals/batches` | AdminTerminalBatchController.create | admin | TerminalBatchService | AuditLog<br/>Organization<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential |
| POST | `/api/v1/admin/terminals/batches/bind-codes` | AdminTerminalBatchController.issue | admin | TerminalBatchService | AuditLog<br/>Organization<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential |
| POST | `/api/v1/admin/terminals/batches/bind-codes/reissue` | AdminTerminalBatchController.reissue | admin | TerminalBatchService | AuditLog<br/>Organization<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential |
| POST | `/api/v1/admin/terminals/batches/bind-codes/revoke` | AdminTerminalBatchController.revoke | admin | TerminalBatchService | AuditLog<br/>Organization<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential |

## `services/api/src/terminals/admin-terminals.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/terminals` | AdminTerminalsController.list | admin | — | — |
| POST | `/api/v1/admin/terminals` | AdminTerminalsController.createPlannedTerminal | admin | AuditService<br/>TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| POST | `/api/v1/admin/terminals/:terminalId/bind-code` | AdminTerminalsController.createBindCode | admin | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| GET | `/api/v1/admin/terminals/:terminalId/capabilities` | AdminTerminalsController.listCapabilities | admin | — | — |
| DELETE | `/api/v1/admin/terminals/:terminalId/capabilities/:capabilityKey` | AdminTerminalsController.clearCapability | admin | — | — |
| PUT | `/api/v1/admin/terminals/:terminalId/capabilities/:capabilityKey` | AdminTerminalsController.updateCapability | admin | — | — |
| GET | `/api/v1/admin/terminals/:terminalId/charge-settings` | AdminTerminalsController.getChargeSettings | admin | TerminalCapabilitiesService | Terminal<br/>TerminalCapability |
| PUT | `/api/v1/admin/terminals/:terminalId/charge-settings` | AdminTerminalsController.updateChargeSettings | admin | AuditService<br/>TerminalCapabilitiesService | AuditLog<br/>Terminal<br/>TerminalCapability |
| PUT | `/api/v1/admin/terminals/:terminalId/daily-free-print-sides` | AdminTerminalsController.updateDailyFreePrintSides | admin | — | — |
| POST | `/api/v1/admin/terminals/:terminalId/emergency-revoke` | AdminTerminalsController.emergencyRevoke | admin | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| PUT | `/api/v1/admin/terminals/:terminalId/home-free-badge` | AdminTerminalsController.updateHomeFreeBadge | admin | — | — |
| PATCH | `/api/v1/admin/terminals/:terminalId/lifecycle` | AdminTerminalsController.updateLifecycle | admin | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| PATCH | `/api/v1/admin/terminals/:terminalId/org` | AdminTerminalsController.assignOrg | admin | AuditService<br/>TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| PATCH | `/api/v1/admin/terminals/:terminalId/profile` | AdminTerminalsController.updateProfile | admin | AuditService<br/>TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| GET | `/api/v1/admin/terminals/org-options` | AdminTerminalsController.orgOptions | admin | — | — |

## `services/api/src/terminals/admin-toolbox.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/terminals/:terminalId/toolbox-config` | AdminToolboxController.getConfig | admin | TerminalToolboxService | Terminal<br/>TerminalHeartbeat<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| PUT | `/api/v1/admin/terminals/:terminalId/toolbox-config` | AdminToolboxController.saveConfig | admin | AuditService<br/>TerminalToolboxService | AuditLog<br/>Terminal<br/>TerminalHeartbeat<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| GET | `/api/v1/admin/toolbox/allowed-hosts` | AdminToolboxController.listAllowedHosts | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/allowed-hosts` | AdminToolboxController.upsertAllowedHost | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/allowed-hosts/:hostId/review` | AdminToolboxController.reviewAllowedHost | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| GET | `/api/v1/admin/toolbox/apps` | AdminToolboxController.listApps | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/apps` | AdminToolboxController.createApp | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/apps/:appKey/suspend` | AdminToolboxController.suspendApp | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| GET | `/api/v1/admin/toolbox/apps/:appKey/versions` | AdminToolboxController.listVersions | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/apps/:appKey/versions` | AdminToolboxController.createVersion | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/apps/:appKey/versions/:version/approve` | AdminToolboxController.approveVersion | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/apps/:appKey/versions/:version/publish` | AdminToolboxController.publishVersion | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/apps/:appKey/versions/:version/reject` | AdminToolboxController.rejectVersion | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| POST | `/api/v1/admin/toolbox/apps/:appKey/versions/:version/submit` | AdminToolboxController.submitVersion | admin | ToolboxGovernanceService | Terminal<br/>TerminalToolboxConfig<br/>ToolboxAllowedHost<br/>ToolboxApp<br/>ToolboxAppVersion<br/>ToolboxLaunchEvent |
| GET | `/api/v1/admin/toolbox/launch-summary` | AdminToolboxController.getLaunchSummary | admin | TerminalToolboxService | Terminal<br/>TerminalHeartbeat<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| GET | `/api/v1/admin/toolbox/terminals` | AdminToolboxController.listTerminals | admin | TerminalToolboxService | Terminal<br/>TerminalHeartbeat<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |

## `services/api/src/terminals/terminals.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/auth/terminal/exchange-bind-code` | TerminalsController.exchangeBindCode | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| POST | `/api/v1/auth/terminal/register` | TerminalsController.register | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| PATCH | `/api/v1/print-tasks/:taskId/status` | TerminalsController.patchTaskStatus | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| GET | `/api/v1/terminals/:terminalId/capabilities` | TerminalsController.getTerminalCapabilities | — | TerminalCapabilitiesService | Terminal<br/>TerminalCapability |
| GET | `/api/v1/terminals/:terminalId/config` | TerminalsController.getTerminalConfig | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| PUT | `/api/v1/terminals/:terminalId/heartbeat` | TerminalsController.heartbeat | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| GET | `/api/v1/terminals/:terminalId/printer-status` | TerminalsController.getTerminalPrinterStatus | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| PUT | `/api/v1/terminals/:terminalId/release-observation` | TerminalsController.reportReleaseObservation | — | ReleaseObservationService | ActiveReleaseObservationAssignment<br/>AgentReleaseArtifact<br/>AgentReleasePlan<br/>AgentReleaseTarget<br/>AuditLog<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalReleaseObservation |
| GET | `/api/v1/terminals/:terminalId/release-observation-plan` | TerminalsController.getReleaseObservationPlan | — | ReleaseObservationService | ActiveReleaseObservationAssignment<br/>AgentReleaseArtifact<br/>AgentReleasePlan<br/>AgentReleaseTarget<br/>AuditLog<br/>PrintTask<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalReleaseObservation |
| POST | `/api/v1/terminals/:terminalId/scan-deletion-audits` | TerminalsController.reportScanDeletionAudit | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| POST | `/api/v1/terminals/:terminalId/tasks/claim` | TerminalsController.claimTasks | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| POST | `/api/v1/terminals/:terminalId/toolbox-events` | TerminalsController.recordToolboxLaunchEvent | — | TerminalToolboxService | Terminal<br/>TerminalHeartbeat<br/>TerminalToolboxConfig<br/>ToolboxLaunchEvent |
| POST | `/api/v1/terminals/boot-ticket` | TerminalsController.createBootTicket | — | TerminalSessionService | Terminal |
| GET | `/api/v1/terminals/public` | TerminalsController.listPublicTerminals | — | TerminalsService | AuditLog<br/>FileObject<br/>Order<br/>OrderItem<br/>Organization<br/>PrintTask<br/>PrintTaskStatusLog<br/>ScanTask<br/>ServiceDeployment<br/>Terminal<br/>TerminalBindCode<br/>TerminalCredential<br/>TerminalHeartbeat<br/>TerminalServicePrice<br/>TerminalSmartCampusConfig |
| POST | `/api/v1/terminals/session-token` | TerminalsController.exchangeSessionToken | — | TerminalSessionService | Terminal |
| POST | `/api/v1/terminals/session-token/refresh` | TerminalsController.refreshSessionToken | — | TerminalSessionService | Terminal |
| GET | `/api/v1/test/sample-visible.pdf` | TerminalsController.getSampleVisiblePdf | — | — | — |
| GET | `/api/v1/test/sample.png` | TerminalsController.getSamplePng | — | — | — |

## `services/api/src/trtc/trtc-llm-proxy.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/trtc/llm/chat/completions` | TrtcLlmProxyController.chatCompletions | — | TrtcLlmProxyService | — |

## `services/api/src/trtc/trtc.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/trtc/session` | TrtcController.startSession | — | — | — |
| POST | `/api/v1/trtc/session/stop` | TrtcController.stopSession | — | — | — |

## `services/api/src/upload-sessions/upload-sessions.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/upload-sessions` | UploadSessionsController.create | — | UploadSessionsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobAiSession<br/>PrintTask |
| DELETE | `/api/v1/upload-sessions/:sessionId` | UploadSessionsController.cancel | — | UploadSessionsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobAiSession<br/>PrintTask |
| GET | `/api/v1/upload-sessions/:sessionId` | UploadSessionsController.status | — | UploadSessionsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobAiSession<br/>PrintTask |
| POST | `/api/v1/upload-sessions/:sessionId/confirm` | UploadSessionsController.confirm | — | UploadSessionsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobAiSession<br/>PrintTask |
| POST | `/api/v1/upload-sessions/:sessionId/files` | UploadSessionsController.upload | — | UploadSessionsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobAiSession<br/>PrintTask |
| POST | `/api/v1/upload-sessions/:sessionId/member-file` | UploadSessionsController.uploadMemberFile | — | UploadSessionsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobAiSession<br/>PrintTask |
| POST | `/api/v1/upload-sessions/scene/resolve` | UploadSessionsController.resolveScene | — | UploadSessionsService | AdvisorArtifact<br/>AdvisorSession<br/>AiResumeResult<br/>AuditLog<br/>FairMaterialPrintBridge<br/>FileObject<br/>JobAiSession<br/>PrintTask |

## `services/api/src/virtual-pay/virtual-pay-admin.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/admin/billing/miniapp-virtual-pay` | VirtualPayAdminController.getSettings | admin | VirtualPayAdminService | AuditLog<br/>MemberServiceCredit<br/>PlatformSetting<br/>VirtualPayOrder |
| PUT | `/api/v1/admin/billing/miniapp-virtual-pay` | VirtualPayAdminController.setEnabled | admin | VirtualPayAdminService | AuditLog<br/>MemberServiceCredit<br/>PlatformSetting<br/>VirtualPayOrder |
| PUT | `/api/v1/admin/billing/miniapp-virtual-pay/goods/:serviceKind` | VirtualPayAdminController.setGoods | admin | VirtualPayAdminService | AuditLog<br/>MemberServiceCredit<br/>PlatformSetting<br/>VirtualPayOrder |
| GET | `/api/v1/admin/billing/miniapp-virtual-pay/orders` | VirtualPayAdminController.listOrders | admin | VirtualPayAdminService | AuditLog<br/>MemberServiceCredit<br/>PlatformSetting<br/>VirtualPayOrder |
| GET | `/api/v1/admin/billing/miniapp-virtual-pay/orders/:id` | VirtualPayAdminController.getOrder | admin | VirtualPayAdminService | AuditLog<br/>MemberServiceCredit<br/>PlatformSetting<br/>VirtualPayOrder |
| POST | `/api/v1/admin/billing/miniapp-virtual-pay/orders/:id/refund` | VirtualPayAdminController.refundOrder | admin | VirtualPayAdminService | AuditLog<br/>MemberServiceCredit<br/>PlatformSetting<br/>VirtualPayOrder |
| POST | `/api/v1/admin/billing/miniapp-virtual-pay/orders/:id/sync` | VirtualPayAdminController.syncOrder | admin | VirtualPayAdminService | AuditLog<br/>MemberServiceCredit<br/>PlatformSetting<br/>VirtualPayOrder |

## `services/api/src/virtual-pay/virtual-pay-credit-redeem.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/kiosk/service-orders/redeem-credit` | VirtualPayCreditRedeemController.redeem | — | VirtualPayCreditRedeemService | AuditLog<br/>EndUser<br/>KioskSession<br/>MemberServiceCredit<br/>MockInterviewTurn<br/>ServiceOrder |

## `services/api/src/virtual-pay/virtual-pay-credits.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/member/service-credits` | VirtualPayCreditsController.list | — | VirtualPayCreditsService | MemberServiceCredit<br/>PlatformSetting |

## `services/api/src/virtual-pay/virtual-pay-order.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| POST | `/api/v1/member/virtual-pay/orders` | VirtualPayOrderController.create | — | VirtualPayOrderService | AuditLog<br/>EndUser<br/>PlatformSetting<br/>VirtualPayOrder |

## `services/api/src/virtual-pay/wechat-miniapp-message.controller.ts`

| 方法 | 路径 | handler | 角色 | Service | Prisma 模型 |
| --- | --- | --- | --- | --- | --- |
| GET | `/api/v1/wechat/miniapp/message` | WechatMiniappMessageController.verify | — | WechatMiniappMessageService | AuditLog<br/>EndUser<br/>MemberServiceCredit<br/>VirtualPayOrder |
| POST | `/api/v1/wechat/miniapp/message` | WechatMiniappMessageController.receive | — | WechatMiniappMessageService | AuditLog<br/>EndUser<br/>MemberServiceCredit<br/>VirtualPayOrder |
