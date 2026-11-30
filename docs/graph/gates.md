<!-- 本文件由 scripts/generate-project-graph.mjs 自动生成，请勿手改。 -->
<!-- 手改会在下次 `node scripts/generate-project-graph.mjs` 时被覆盖。 -->
# 门禁图谱

## 为什么要有这一册

「门禁存在」「门禁有名字」「门禁在 CI 里跑」是三件不同的事，任何一层都可能断：

| 层 | 断了会怎样 | 谁在守 |
| --- | --- | --- |
| 脚本文件存在 → package.json 里有脚本名 | 门禁写完就从没跑过，**零信号** | 本册（下方「无脚本名」表） |
| 有脚本名 → 进 CI 执行闭包 | 本地能跑、CI 不跑 | `scripts/verify-ci-gate-coverage.mjs`（权威） |
| 断言的路径 → 文件真实存在 | 断言恒真，门禁形同虚设 | 本册（下方「断言路径不存在」表） |

`verify:ci-gate-coverage` 枚举的是 package.json 里**已声明**的脚本名。
一个 `.mjs` 文件如果压根没被起过名字，它连枚举入口都进不去 —— 那一层只有本册能看见。

──────────────────────────────────────────────────────────────────────

## 无脚本名：文件存在，但从未被执行（0）

判定：文件在 `scripts/` 下、不是被别的门禁 import 的辅助库、且没有任何
workspace 包的 `package.json` scripts 指向它。

_（空）_

──────────────────────────────────────────────────────────────────────

## 有脚本名但不在 CI 执行闭包里（15）

这一栏是**尽力而为的推断**，权威是 `verify:ci-gate-coverage` 加
`scripts/ci-gate-exemptions.json`。已在豁免清单里登记的（需要真实凭证 / 真机 /
本地服务）出现在这里是正常的。

| 门禁脚本 | 脚本名 |
| --- | --- |
| `apps/kiosk/scripts/audit-qingxu-v2-drafts.mjs` | `@ai-job-print/kiosk::audit:qingxu-v2-drafts` |
| `apps/kiosk/scripts/probe-activity-favorites-44.mjs` | `@ai-job-print/kiosk::verify:probe-activity-favorites-44` |
| `apps/kiosk/scripts/probe-ai-failure-honesty-45.mjs` | `@ai-job-print/kiosk::verify:probe-ai-failure-honesty-45` |
| `apps/kiosk/scripts/probe-ai-resume-closure-42.mjs` | `@ai-job-print/kiosk::verify:probe-ai-resume-closure-42` |
| `apps/kiosk/scripts/probe-file-closure-43.mjs` | `@ai-job-print/kiosk::verify:probe-file-closure-43` |
| `apps/kiosk/scripts/probe-member-session-41.mjs` | `@ai-job-print/kiosk::verify:probe-member-session-41` |
| `apps/terminal-agent/scripts/verify-boot-spool-guard-windows.ts` | `terminal-agent::verify:boot-spool-guard-windows` |
| `apps/terminal-agent/scripts/verify-print-queue-residue-windows.ts` | `terminal-agent::verify:print-queue-residue-windows` |
| `apps/terminal-agent/scripts/verify-scan-wia-deskew-windows.ts` | `terminal-agent::verify:scan-wia-deskew-windows` |
| `scripts/generate-project-graph.mjs` | `ai-job-print-terminal::graph`<br/>`ai-job-print-terminal::graph:check` |
| `scripts/project-graph-query.mjs` | `ai-job-print-terminal::graph:query` |
| `scripts/verify-deploy-authorization-gate.mjs` | `ai-job-print-terminal::verify:deploy-authorization-gate` |
| `services/api/scripts/verify-cos-live.ts` | `@ai-job-print/api::verify:cos:live` |
| `services/api/scripts/verify-llm-connectivity.ts` | `@ai-job-print/api::verify:llm-connectivity` |
| `services/api/scripts/verify-ocr-baidu-live.ts` | `@ai-job-print/api::verify:ocr-baidu-live` |

──────────────────────────────────────────────────────────────────────

## 断言了不存在的路径（8）

门禁里写着某个仓库路径，但该路径在 git 里不存在。可能是文件被移动/删除后门禁
没跟着改 —— 这类断言往往已经恒真或恒假，需要人确认。

| 门禁脚本 | 找不到的路径 |
| --- | --- |
| `apps/kiosk/scripts/verify-data-request-ui.mjs` | `apps/admin/src/routes/member-privacy/index.tsx`<br/>`apps/admin/src/services/api/memberPrivacyAdmin.ts` |
| `apps/kiosk/scripts/verify-kiosk-visible-actions-truth.mjs` | `src/pages/resume/ResumeExportPage.tsx` |
| `apps/kiosk/scripts/verify-profile-commercial-first-batch.mjs` | `apps/kiosk/scripts/verify-lightflow-4188-layout-parity.mjs` |
| `apps/partner/scripts/verify-partner-refresh-safe.mjs` | `services/api/policies.ts` |
| `services/api/scripts/verify-conversation-memory-forget-logout-switch.ts` | `services/api/aiHttpAdapter.ts`<br/>`services/api/aiSessionForget.ts` |
| `services/api/scripts/verify-legal-doc-version.ts` | `services/api/legalDocs.ts` |
| `services/api/scripts/verify-policy-eligibility-authoring.ts` | `services/api/policies.ts` |
| `services/api/scripts/verify-wave2-account-rebind.ts` | `services/auth/memberAuthApi.ts` |

──────────────────────────────────────────────────────────────────────

## 反向索引：文件 → 断言它的门禁

**改文件前查这里**，就知道会红哪条门禁。共 2370 个文件被至少一条门禁断言。

命令行版本（推荐，支持前缀匹配）：
```bash
node scripts/project-graph-query.mjs file <路径>
```


<details>
<summary><code>.ccg/tasks/archive/</code> — 8 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `.ccg/tasks/archive/2026-07/user-center-commercial-closure-plan/plan.md` | `verify-profile-commercial-first-batch.mjs` |
| `.ccg/tasks/archive/2026-07/user-center-commercial-closure-plan/requirements.md` | `verify-profile-commercial-first-batch.mjs` |
| `.ccg/tasks/archive/2026-07/user-center-commercial-closure-plan/review.md` | `verify-profile-commercial-first-batch.mjs` |
| `.ccg/tasks/archive/2026-07/user-center-commercial-closure-plan/task.json` | `verify-profile-commercial-first-batch.mjs` |
| `.ccg/tasks/archive/2026-07/user-center-wave0-truth-baseline/plan.md` | `verify-profile-commercial-first-batch.mjs` |
| `.ccg/tasks/archive/2026-07/user-center-wave0-truth-baseline/requirements.md` | `verify-profile-commercial-first-batch.mjs` |
| `.ccg/tasks/archive/2026-07/user-center-wave0-truth-baseline/review.md` | `verify-profile-commercial-first-batch.mjs` |
| `.ccg/tasks/archive/2026-07/user-center-wave0-truth-baseline/task.json` | `verify-profile-commercial-first-batch.mjs` |

</details>

<details>
<summary><code>.github/workflows/ci.yml/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `.github/workflows/ci.yml` | `verify-browser-spec-coverage.mjs`<br/>`verify-data-request-ui.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-job-ai-history-privacy-ui.mjs`<br/>`verify-job-ai-ui.mjs`<br/>`verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-lightflow-k2c-interview.mjs`<br/>`verify-member-login-dialog.mjs`<br/>`verify-mic-capability-truth.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs`<br/>`verify-profile-print-orders-login-smoke.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-boot-spool-guard.mjs`<br/>`verify-service-desk-foundation.mjs`<br/>`gates.mjs`<br/>`verify-ci-gate-coverage.mjs`<br/>`verify-ci-main-runs-complete.mjs`<br/>`verify-release-bundle.mjs`<br/>`verify-contract-review-preprod-readiness.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-copy-quota.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-ops-dashboard.ts`<br/>`verify-job-ai-privacy.ts`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-info-ai-real-acceptance.ts`<br/>`verify-partner-excel-template.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-policy-eligibility-authoring.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-profile-commercial-first-batch-acceptance.ts` |

</details>

<details>
<summary><code>.github/workflows/cleanup-stale-releases.yml/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `.github/workflows/cleanup-stale-releases.yml` | `verify-server-maintenance-workflows.mjs` |

</details>

<details>
<summary><code>.github/workflows/deploy-precheck.yml/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `.github/workflows/deploy-precheck.yml` | `verify-server-maintenance-workflows.mjs` |

</details>

<details>
<summary><code>.github/workflows/deploy.yml/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `.github/workflows/deploy.yml` | `verify-deploy-vite-env-coverage.mjs`<br/>`verify-ci-main-runs-complete.mjs`<br/>`verify-deploy-authorization-gate.mjs`<br/>`verify-deploy-fetch-cleanup.mjs`<br/>`verify-deploy-gates-in-sync.mjs`<br/>`verify-deploy-rollback.mjs`<br/>`verify-release-bundle.mjs`<br/>`verify-server-maintenance-workflows.mjs` |

</details>

<details>
<summary><code>.github/workflows/server-cleanup.yml/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `.github/workflows/server-cleanup.yml` | `verify-deploy-rollback.mjs`<br/>`verify-server-maintenance-workflows.mjs` |

</details>

<details>
<summary><code>.github/workflows/windows-agent-installer.yml/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `.github/workflows/windows-agent-installer.yml` | `verify-boot-spool-guard.mjs`<br/>`verify-scan-deskew.ts`<br/>`verify-scan-wia-deskew.ts`<br/>`verify-ci-gate-coverage.mjs` |

</details>

<details>
<summary><code>apps/admin/index.html/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/admin/index.html` | `verify-compliance-copy.mjs` |

</details>

<details>
<summary><code>apps/admin/package.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/admin/package.json` | `verify-console-screen-ui.mjs`<br/>`verify-service-desk-dashboard-ui.mjs`<br/>`verify-data-request-ui.mjs` |

</details>

<details>
<summary><code>apps/admin/scripts/</code> — 11 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/admin/scripts/support/admin-phone-transfer-ui-contract.mjs` | `verify-admin-phone-transfer-ui.mjs` |
| `apps/admin/scripts/support/auth-second-factor-module.mjs` | `verify-admin-account-settings-ui.mjs`<br/>`verify-admin-login-second-factor.mjs`<br/>`verify-admin-phone-transfer-ui.mjs` |
| `apps/admin/scripts/verify-admin-ai-usage-contract.mjs` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/scripts/verify-admin-ai-usage-render.mjs` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/scripts/verify-console-batch5-copy.mjs` | `verify-console-plain-copy.mjs` |
| `apps/admin/scripts/verify-console-batch6-copy.mjs` | `verify-console-plain-copy.mjs` |
| `apps/admin/scripts/verify-console-batch7-copy.mjs` | `verify-console-plain-copy.mjs` |
| `apps/admin/scripts/verify-console-privacy-copy.mjs` | `verify-console-plain-copy.mjs` |
| `apps/admin/scripts/verify-console-screen-details.mjs` | `verify-console-screen-ui.mjs` |
| `apps/admin/scripts/verify-honest-placeholders.mjs` | `verify-partner-stats-contract.mjs` |
| `apps/admin/scripts/verify-user-closure-ui.mjs` | `verify-admin-users-ui.mjs` |

</details>

<details>
<summary><code>apps/admin/src/</code> — 198 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/admin/src/UnhandledRejectionBanner.tsx` | `verify-no-raw-error-render.mjs` |
| `apps/admin/src/layouts/AdminLayoutWrapper.tsx` | `verify-admin-account-settings-ui.mjs`<br/>`verify-admin-offline-agencies-ui.mjs`<br/>`verify-console-screen-details.mjs`<br/>`verify-service-desk-dashboard-ui.mjs` |
| `apps/admin/src/layouts/adminNav.ts` | `verify-admin-billing-ui.mjs`<br/>`verify-admin-content-trust-ui.mjs`<br/>`verify-admin-job-materials-ui.mjs`<br/>`verify-admin-offline-agencies-ui.mjs`<br/>`verify-admin-print-scan-ui.mjs`<br/>`verify-console-screen-details.mjs`<br/>`verify-data-request-ui.mjs`<br/>`verify-legal-doc-version.ts` |
| `apps/admin/src/lib/auditActionLabels.ts` | `verify-admin-partner-contact-phone-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-ai-safety-lexicon.ts` |
| `apps/admin/src/lib/kioskPayScreenNote.ts` | `verify-console-plain-copy.mjs` |
| `apps/admin/src/lib/printErrorText.ts` | `verify-console-plain-copy.mjs` |
| `apps/admin/src/main.tsx` | `verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/account-settings/AdminInitialPhoneBindingCard.tsx` | `verify-admin-account-settings-ui.mjs` |
| `apps/admin/src/routes/account-settings/AdminPhoneTransferCard.tsx` | `verify-admin-phone-transfer-ui.mjs` |
| `apps/admin/src/routes/account-settings/PhoneBindingCard.tsx` | `verify-admin-account-settings-ui.mjs` |
| `apps/admin/src/routes/account-settings/index.tsx` | `verify-admin-account-settings-ui.mjs`<br/>`verify-admin-phone-transfer-ui.mjs`<br/>`verify-datetime-honesty.mjs` |
| `apps/admin/src/routes/ai-config/index.tsx` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/routes/ai-services/AiAccessSwitchesPanel.tsx` | `verify-admin-ai-access-ui.mjs` |
| `apps/admin/src/routes/ai-services/AiLogsTable.tsx` | `verify-admin-ai-access-ui.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/ai-services/AiOperationCostTable.tsx` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/routes/ai-services/AiQuotaLimitPanel.tsx` | `verify-admin-ai-quota-limit-ui.mjs` |
| `apps/admin/src/routes/ai-services/AiQuotaUsagePanel.tsx` | `verify-admin-ai-quota-limit-ui.mjs`<br/>`verify-admin-ai-quota-ui.mjs`<br/>`verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/routes/ai-services/AiUsageBreakdownTable.tsx` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/routes/ai-services/AiUsagePanel.tsx` | `verify-admin-ai-quota-limit-ui.mjs`<br/>`verify-admin-ai-quota-ui.mjs`<br/>`verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/routes/ai-services/aiLogDisplay.ts` | `verify-admin-ai-usage-contract.mjs`<br/>`verify-console-batch5-copy.mjs`<br/>`verify-console-batch6-copy.mjs` |
| `apps/admin/src/routes/ai-services/aiOperationLabels.ts` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/routes/ai-services/aiUsageDisplay.ts` | `verify-admin-ai-usage-contract.mjs`<br/>`verify-admin-ai-usage-ui.mjs`<br/>`verify-console-batch6-copy.mjs` |
| `apps/admin/src/routes/ai-services/index.tsx` | `verify-admin-ai-access-ui.mjs`<br/>`verify-admin-ai-quota-ui.mjs`<br/>`verify-admin-ai-usage-ui.mjs`<br/>`verify-job-ai-ops-dashboard-ui.mjs` |
| `apps/admin/src/routes/alerts/alertDetailText.ts` | `verify-service-desk-dashboard-ui.mjs` |
| `apps/admin/src/routes/alerts/index.tsx` | `verify-feedback-sla.mjs`<br/>`verify-service-desk-dashboard-ui.mjs` |
| `apps/admin/src/routes/audit/AuditDetailDrawer.tsx` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/audit/auditColumns.tsx` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/audit/auditFilters.ts` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/audit/auditPayloadLabels.ts` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/audit/auditPresentation.ts` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/audit/index.tsx` | `verify-admin-partner-contact-phone-ui.mjs`<br/>`verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/billing/index.tsx` | `verify-admin-billing-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-price-single-source.mjs`<br/>`verify-print-color-duplex-capability.ts` |
| `apps/admin/src/routes/components/BulkPublishButton.tsx` | `verify-admin-content-trust-ui.mjs` |
| `apps/admin/src/routes/components/RecentEmergencyAuditCard.tsx` | `verify-source-publish-actions.mjs` |
| `apps/admin/src/routes/components/recruitment/RecruitmentHostingNotice.test.tsx` | `verify-compliance-copy.mjs`<br/>`verify-production-runtime-gates.ts` |
| `apps/admin/src/routes/dashboard/DashboardDeviceStatus.tsx` | `verify-service-desk-dashboard-ui.mjs` |
| `apps/admin/src/routes/dashboard/DashboardWidgets.tsx` | `verify-console-batch5-copy.mjs` |
| `apps/admin/src/routes/dashboard/RecentActivity.tsx` | `verify-datetime-honesty.mjs` |
| `apps/admin/src/routes/dashboard/RecentPrintTasks.tsx` | `verify-console-batch5-copy.mjs` |
| `apps/admin/src/routes/dashboard/dashboardRows.ts` | `verify-service-desk-dashboard-ui.mjs`<br/>`verify-datetime-honesty.mjs` |
| `apps/admin/src/routes/dashboard/index.tsx` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/routes/dashboard/printerStatusSummary.ts` | `verify-service-desk-dashboard-ui.mjs` |
| `apps/admin/src/routes/devices/TerminalFleetOverview.tsx` | `verify-admin-device-fleet-overview-ui.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/devices/index.tsx` | `verify-admin-device-fleet-overview-ui.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/fair-sources/FairSourceReviewActions.tsx` | `verify-source-publish-actions.mjs` |
| `apps/admin/src/routes/fair-sources/index.tsx` | `verify-source-publish-actions.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-jobfair-checkin.ts` |
| `apps/admin/src/routes/fairs/components/CompaniesTab.tsx` | `verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/fairs/components/MaterialsTab.tsx` | `verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/fairs/components/ZonesTab.tsx` | `verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/files/FileTable.tsx` | `verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/files/fileMeta.ts` | `verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/files/retentionMeta.ts` | `verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/import-batches/index.tsx` | `verify-source-publish-actions.mjs` |
| `apps/admin/src/routes/index.tsx` | `verify-admin-account-settings-ui.mjs`<br/>`verify-admin-billing-ui.mjs`<br/>`verify-admin-device-fleet-overview-ui.mjs`<br/>`verify-admin-job-materials-ui.mjs`<br/>`verify-admin-offline-agencies-ui.mjs`<br/>`verify-admin-print-scan-ui.mjs`<br/>`verify-console-screen-details.mjs`<br/>`verify-data-request-ui.mjs`<br/>`frontend.mjs` |
| `apps/admin/src/routes/job-materials/index.tsx` | `verify-admin-job-materials-ui.mjs` |
| `apps/admin/src/routes/job-sources/JobSourceReviewActions.tsx` | `verify-source-publish-actions.mjs` |
| `apps/admin/src/routes/job-sources/index.tsx` | `verify-source-publish-actions.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-job-content-screening.ts` |
| `apps/admin/src/routes/legal-docs/LegalDocPreview.tsx` | `verify-legal-doc-version.ts` |
| `apps/admin/src/routes/legal-docs/SelfNoteTabCard.tsx` | `verify-support-contact.ts` |
| `apps/admin/src/routes/legal-docs/SupportContactCard.tsx` | `verify-support-contact.ts` |
| `apps/admin/src/routes/legal-docs/index.tsx` | `verify-service-desk-dashboard-ui.mjs`<br/>`verify-legal-doc-version.ts`<br/>`verify-support-contact.ts` |
| `apps/admin/src/routes/legal-docs/legalDocRender.ts` | `verify-legal-doc-version.ts` |
| `apps/admin/src/routes/login/LegalDocsModal.tsx` | `verify-service-desk-dashboard-ui.mjs`<br/>`verify-legal-doc-version.ts` |
| `apps/admin/src/routes/login/SecondFactorPanel.tsx` | `verify-admin-login-second-factor.mjs` |
| `apps/admin/src/routes/login/index.tsx` | `verify-admin-account-settings-ui.mjs`<br/>`verify-admin-login-second-factor.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/member-benefits/grantFormModel.ts` | `verify-admin-ai-quota-ui.mjs` |
| `apps/admin/src/routes/member-benefits/index.tsx` | `verify-admin-ai-quota-ui.mjs` |
| `apps/admin/src/routes/member-feedback/FeedbackSlaBadges.tsx` | `verify-feedback-sla.mjs` |
| `apps/admin/src/routes/member-feedback/feedbackSla.ts` | `verify-feedback-sla.mjs` |
| `apps/admin/src/routes/member-feedback/index.tsx` | `verify-feedback-sla.mjs` |
| `apps/admin/src/routes/offline-agencies/JobsDrawer.tsx` | `verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/orders/OrderAftercare.tsx` | `verify-admin-orders-readonly-ui.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-api20-manual-refund.ts` |
| `apps/admin/src/routes/orders/OrderDetailDrawer.tsx` | `verify-admin-orders-readonly-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-api20-manual-refund.ts` |
| `apps/admin/src/routes/orders/OrderPaymentActions.tsx` | `verify-admin-orders-readonly-ui.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-api20-manual-refund.ts` |
| `apps/admin/src/routes/orders/index.tsx` | `verify-admin-orders-readonly-ui.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-api20-manual-refund.ts` |
| `apps/admin/src/routes/orders/orderColumns.tsx` | `verify-admin-orders-readonly-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/orders/orderDisplay.ts` | `verify-admin-orders-readonly-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-user-closure-ui.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-api20-manual-refund.ts` |
| `apps/admin/src/routes/orders/orderHonestyCopy.ts` | `verify-admin-orders-readonly-ui.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/orders/useOrderDetail.ts` | `verify-admin-orders-readonly-ui.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-api20-manual-refund.ts` |
| `apps/admin/src/routes/partners/ContentTrustCell.tsx` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/partners/OrgContentTrustPanel.tsx` | `verify-admin-content-trust-ui.mjs` |
| `apps/admin/src/routes/partners/OrgDetailDrawer.tsx` | `verify-admin-offline-agencies-ui.mjs` |
| `apps/admin/src/routes/partners/OrgQualificationSection.tsx` | `verify-admin-offline-agencies-ui.mjs` |
| `apps/admin/src/routes/partners/PartnerAccountActionDialog.tsx` | `verify-admin-partner-contact-phone-ui.mjs`<br/>`verify-partner-account-action-ui.mjs` |
| `apps/admin/src/routes/partners/PartnerAccountManager.tsx` | `verify-admin-partner-contact-phone-ui.mjs`<br/>`verify-partner-account-action-ui.mjs` |
| `apps/admin/src/routes/partners/PartnerTable.tsx` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/partners/contentTrustRules.ts` | `verify-admin-content-trust-ui.mjs`<br/>`verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/partners/index.tsx` | `verify-admin-content-trust-ui.mjs`<br/>`verify-admin-offline-agencies-ui.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/partners/orgFormParts.tsx` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/partners/orgPresentation.ts` | `verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/partners/partner-account-action-steps/ActionCredentialSteps.tsx` | `verify-partner-account-action-ui.mjs` |
| `apps/admin/src/routes/partners/partner-account-action-steps/ContactPhoneRegistrationSteps.tsx` | `verify-admin-partner-contact-phone-ui.mjs` |
| `apps/admin/src/routes/partners/partner-account-action-steps/PhoneRebindSteps.tsx` | `verify-partner-account-action-ui.mjs` |
| `apps/admin/src/routes/partners/partnerContactPhoneEligibility.ts` | `verify-admin-partner-contact-phone-ui.mjs` |
| `apps/admin/src/routes/partners/usePartnerAccountAction.ts` | `verify-admin-partner-contact-phone-ui.mjs`<br/>`verify-partner-account-action-ui.mjs` |
| `apps/admin/src/routes/peripherals/PeripheralDrawer.tsx` | `verify-admin-peripheral-views.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/peripherals/index.tsx` | `verify-admin-peripheral-views.mjs`<br/>`verify-admin-terminal-network-diagnostics-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-honest-placeholders.mjs`<br/>`verify-datetime-honesty.mjs` |
| `apps/admin/src/routes/peripherals/peripheralViews.ts` | `verify-admin-peripheral-views.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/permissions/AccountStatusDialog.tsx` | `verify-admin-internal-accounts-ui.mjs` |
| `apps/admin/src/routes/permissions/AccountsTable.tsx` | `verify-admin-internal-accounts-ui.mjs` |
| `apps/admin/src/routes/permissions/BackupAdminDrawer.tsx` | `verify-admin-internal-accounts-ui.mjs` |
| `apps/admin/src/routes/permissions/index.tsx` | `verify-admin-internal-accounts-ui.mjs`<br/>`verify-honest-placeholders.mjs` |
| `apps/admin/src/routes/permissions/presentation.ts` | `verify-admin-internal-accounts-ui.mjs` |
| `apps/admin/src/routes/policy-sources/index.tsx` | `verify-source-publish-actions.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/print-scan/CapabilityCenter.tsx` | `verify-admin-print-scan-ui.mjs`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-scan-device-sessions.ts` |
| `apps/admin/src/routes/print-scan/CapabilityRows.tsx` | `verify-admin-print-scan-ui.mjs` |
| `apps/admin/src/routes/print-scan/CloseUnpaidPrintTaskForm.tsx` | `verify-admin-print-scan-ui.mjs` |
| `apps/admin/src/routes/print-scan/FreePrintQuotaCard.tsx` | `verify-free-print-quota.ts` |
| `apps/admin/src/routes/print-scan/FulfillmentJobList.tsx` | `verify-admin-print-scan-ui.mjs` |
| `apps/admin/src/routes/print-scan/PrintRetryButton.tsx` | `verify-admin-print-scan-ui.mjs` |
| `apps/admin/src/routes/print-scan/index.tsx` | `verify-admin-print-scan-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-free-print-quota.ts`<br/>`verify-print-queue-timeout.ts` |
| `apps/admin/src/routes/printers/PrinterOutputCell.tsx` | `verify-console-plain-copy.mjs`<br/>`verify-service-desk-dashboard-ui.mjs` |
| `apps/admin/src/routes/printers/index.tsx` | `verify-console-plain-copy.mjs`<br/>`verify-service-desk-dashboard-ui.mjs`<br/>`verify-datetime-honesty.mjs` |
| `apps/admin/src/routes/privacy-requests/index.tsx` | `verify-console-privacy-copy.mjs`<br/>`verify-user-closure-ui.mjs`<br/>`verify-data-request-ui.mjs` |
| `apps/admin/src/routes/screen/GovGrid.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-console-screen-details.mjs`<br/>`verify-console-screen-ui.mjs` |
| `apps/admin/src/routes/screen/OpsGrid.tsx` | `verify-console-batch5-copy.mjs` |
| `apps/admin/src/routes/screen/TerminalTwinView.tsx` | `verify-console-batch5-copy.mjs` |
| `apps/admin/src/routes/screen/UsageHostingOff.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-console-screen-details.mjs` |
| `apps/admin/src/routes/screen/UsageView.tsx` | `verify-console-batch6-copy.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-console-screen-details.mjs`<br/>`verify-console-screen-ui.mjs` |
| `apps/admin/src/routes/screen/aiScreenDisplay.ts` | `verify-console-batch5-copy.mjs` |
| `apps/admin/src/routes/screen/index.tsx` | `verify-console-screen-ui.mjs` |
| `apps/admin/src/routes/screen/metricLabels.ts` | `verify-console-batch5-copy.mjs`<br/>`verify-console-privacy-copy.mjs` |
| `apps/admin/src/routes/screen/screenMeta.ts` | `verify-console-screen-ui.mjs` |
| `apps/admin/src/routes/screen/screenTabs.ts` | `verify-console-screen-details.mjs` |
| `apps/admin/src/routes/screen/screenView.tsx` | `verify-console-screen-ui.mjs` |
| `apps/admin/src/routes/screensaver/AssetUploadNotice.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-console-batch7-copy.mjs` |
| `apps/admin/src/routes/screensaver/AssetsTab.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-console-batch7-copy.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/screensaver/PlaylistsTab.tsx` | `verify-console-plain-copy.mjs`<br/>`verify-service-desk-dashboard-ui.mjs` |
| `apps/admin/src/routes/screensaver/TerminalsTab.tsx` | `verify-console-batch7-copy.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/screensaver/assetUploadRules.ts` | `verify-console-batch7-copy.mjs` |
| `apps/admin/src/routes/screensaver/index.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-service-desk-dashboard-ui.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/admin/src/routes/screensaver/terminalConfigState.ts` | `verify-console-batch7-copy.mjs` |
| `apps/admin/src/routes/smart-campus/index.tsx` | `verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/sync-sources/SyncSourceWriteActions.tsx` | `verify-backend-p0-contracts.mjs` |
| `apps/admin/src/routes/sync-sources/index.tsx` | `verify-no-raw-error-render.mjs`<br/>`verify-backend-p0-contracts.mjs` |
| `apps/admin/src/routes/terminals/CreatePlannedTerminalDialog.tsx` | `verify-admin-terminal-bind-code-ui.mjs` |
| `apps/admin/src/routes/terminals/ReleaseObservationPanel.tsx` | `verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/terminals/TerminalBindCodeDialog.tsx` | `verify-admin-terminal-bind-code-ui.mjs` |
| `apps/admin/src/routes/terminals/TerminalDailyFreeSidesSection.tsx` | `verify-free-print-quota.ts` |
| `apps/admin/src/routes/terminals/TerminalDetailDrawer.tsx` | `verify-admin-terminal-bind-code-ui.mjs`<br/>`verify-admin-terminal-network-diagnostics-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-free-print-quota.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-terminal-device-config.ts` |
| `apps/admin/src/routes/terminals/TerminalLifecycleActions.tsx` | `verify-admin-terminal-bind-code-ui.mjs`<br/>`verify-console-plain-copy.mjs` |
| `apps/admin/src/routes/terminals/TerminalNetworkDiagnostics.tsx` | `verify-admin-terminal-network-diagnostics-ui.mjs` |
| `apps/admin/src/routes/terminals/TerminalPrinterQueue.tsx` | `verify-admin-terminal-network-diagnostics-ui.mjs` |
| `apps/admin/src/routes/terminals/index.tsx` | `verify-admin-terminal-bind-code-ui.mjs`<br/>`verify-admin-terminal-network-diagnostics-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-datetime-honesty.mjs`<br/>`verify-print-scan-first-release.ts`<br/>`verify-terminal-device-config.ts` |
| `apps/admin/src/routes/terminals/printCompletionEvidence.ts` | `verify-print-completion-evidence.ts` |
| `apps/admin/src/routes/terminals/printerQueueView.ts` | `verify-admin-terminal-network-diagnostics-ui.mjs` |
| `apps/admin/src/routes/terminals/terminalStatusViews.ts` | `verify-admin-peripheral-views.mjs`<br/>`verify-admin-terminal-network-diagnostics-ui.mjs` |
| `apps/admin/src/routes/toolbox/components/TerminalToolboxPanel.tsx` | `verify-toolbox-review-ui.mjs` |
| `apps/admin/src/routes/toolbox/components/TerminalToolboxRow.tsx` | `verify-toolbox-review-ui.mjs`<br/>`verify-terminal-device-config.ts` |
| `apps/admin/src/routes/toolbox/components/ToolboxAllowedHostPanel.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-toolbox-review-ui.mjs` |
| `apps/admin/src/routes/toolbox/components/ToolboxGovernancePanel.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-toolbox-review-ui.mjs` |
| `apps/admin/src/routes/toolbox/components/ToolboxLaunchSummaryCard.tsx` | `verify-toolbox-review-ui.mjs`<br/>`verify-toolbox-launch-events.ts` |
| `apps/admin/src/routes/toolbox/constants.ts` | `verify-console-batch5-copy.mjs`<br/>`verify-toolbox-review-ui.mjs`<br/>`verify-terminal-device-config.ts` |
| `apps/admin/src/routes/toolbox/index.tsx` | `verify-toolbox-review-ui.mjs`<br/>`verify-toolbox-launch-events.ts` |
| `apps/admin/src/routes/users/UserClosureDialog.tsx` | `verify-user-closure-ui.mjs` |
| `apps/admin/src/routes/users/UserDetailDrawer.tsx` | `verify-admin-users-ui.mjs`<br/>`verify-user-closure-ui.mjs` |
| `apps/admin/src/routes/users/UserStatusDialog.tsx` | `verify-admin-users-ui.mjs` |
| `apps/admin/src/routes/users/index.tsx` | `verify-admin-users-ui.mjs`<br/>`verify-user-closure-ui.mjs` |
| `apps/admin/src/routes/users/userClosurePresentation.ts` | `verify-user-closure-ui.mjs` |
| `apps/admin/src/routes/users/userPresentation.ts` | `verify-admin-users-ui.mjs`<br/>`verify-console-privacy-copy.mjs` |
| `apps/admin/src/services/api/adminAiHttpAdapter.ts` | `verify-job-ai-ops-dashboard-ui.mjs` |
| `apps/admin/src/services/api/adminBilling.ts` | `verify-admin-billing-ui.mjs` |
| `apps/admin/src/services/api/adminHttpAdapter.ts` | `verify-admin-device-fleet-overview-ui.mjs`<br/>`verify-admin-terminal-bind-code-ui.mjs`<br/>`verify-source-publish-actions.mjs` |
| `apps/admin/src/services/api/adminMockAdapter.ts` | `verify-admin-device-fleet-overview-ui.mjs`<br/>`verify-admin-terminal-bind-code-ui.mjs`<br/>`verify-source-publish-actions.mjs` |
| `apps/admin/src/services/api/adminOps.ts` | `verify-service-desk-dashboard-ui.mjs` |
| `apps/admin/src/services/api/adminOrdersReadonly.ts` | `verify-admin-orders-readonly-ui.mjs` |
| `apps/admin/src/services/api/adminPrintJobs.ts` | `verify-admin-orders-readonly-ui.mjs` |
| `apps/admin/src/services/api/adminPrivacyRequests.ts` | `verify-data-request-ui.mjs` |
| `apps/admin/src/services/api/adminUsers.ts` | `verify-admin-users-ui.mjs`<br/>`verify-user-closure-ui.mjs` |
| `apps/admin/src/services/api/aiAccess.ts` | `verify-admin-ai-access-ui.mjs` |
| `apps/admin/src/services/api/aiConfig.ts` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/services/api/aiQuotaLimits.ts` | `verify-admin-ai-quota-limit-ui.mjs` |
| `apps/admin/src/services/api/aiQuotaUsage.ts` | `verify-admin-ai-quota-ui.mjs` |
| `apps/admin/src/services/api/aiUsage.ts` | `verify-job-ai-ops-dashboard-ui.mjs` |
| `apps/admin/src/services/api/aiUsageDaily.ts` | `verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/services/api/client.ts` | `verify-toolbox-review-ui.mjs`<br/>`verify-deploy-gates-in-sync.mjs` |
| `apps/admin/src/services/api/companiesAdmin.ts` | `verify-companies.ts` |
| `apps/admin/src/services/api/consoleScreen.ts` | `verify-console-screen-ui.mjs` |
| `apps/admin/src/services/api/devices.ts` | `verify-admin-device-fleet-overview-ui.mjs`<br/>`verify-admin-terminal-bind-code-ui.mjs` |
| `apps/admin/src/services/api/files.ts` | `verify-admin-file-lifecycle.mjs` |
| `apps/admin/src/services/api/freePrintQuota.ts` | `verify-free-print-quota.ts` |
| `apps/admin/src/services/api/freePrintQuotaRules.ts` | `verify-free-print-quota.ts` |
| `apps/admin/src/services/api/internalAccounts.ts` | `verify-admin-internal-accounts-ui.mjs` |
| `apps/admin/src/services/api/jobMaterials.ts` | `verify-admin-job-materials-ui.mjs` |
| `apps/admin/src/services/api/memberBenefitsAdmin.ts` | `verify-admin-ai-quota-ui.mjs` |
| `apps/admin/src/services/api/offlineAgenciesAdmin.ts` | `verify-admin-offline-agencies-ui.mjs`<br/>`verify-backend-p0-contracts.mjs` |
| `apps/admin/src/services/api/offlineAgencyGovernance.ts` | `verify-admin-offline-agencies-ui.mjs` |
| `apps/admin/src/services/api/orgsAdmin.ts` | `verify-admin-partner-contact-phone-ui.mjs`<br/>`verify-partner-account-action-ui.mjs` |
| `apps/admin/src/services/api/policiesAdmin.ts` | `verify-source-publish-actions.mjs` |
| `apps/admin/src/services/api/printScan.ts` | `verify-admin-print-scan-ui.mjs`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-scan-device-sessions.ts` |
| `apps/admin/src/services/api/registerPartnerContactPhone.ts` | `verify-admin-partner-contact-phone-ui.mjs` |
| `apps/admin/src/services/api/screensaver.ts` | `verify-screensaver-content.ts` |
| `apps/admin/src/services/api/sourcePaging.ts` | `verify-source-publish-actions.mjs` |
| `apps/admin/src/services/api/toolbox.ts` | `verify-toolbox-review-ui.mjs`<br/>`verify-toolbox-launch-events.ts` |
| `apps/admin/src/services/api/types.ts` | `verify-admin-device-fleet-overview-ui.mjs`<br/>`verify-admin-terminal-bind-code-ui.mjs`<br/>`verify-admin-terminal-network-diagnostics-ui.mjs`<br/>`verify-job-ai-ops-dashboard-ui.mjs`<br/>`verify-jobfair-checkin.ts`<br/>`verify-print-scan-first-release.ts` |
| `apps/admin/src/services/api/userErrorMessage.ts` | `verify-admin-ai-access-ui.mjs`<br/>`verify-admin-ai-usage-ui.mjs` |
| `apps/admin/src/services/auth/index.ts` | `verify-admin-account-settings-ui.mjs`<br/>`verify-admin-login-second-factor.mjs`<br/>`verify-admin-phone-transfer-ui.mjs`<br/>`verify-partner-account-action-ui.mjs` |
| `apps/admin/src/services/auth/secondFactor.ts` | `verify-admin-login-second-factor.mjs` |

</details>

<details>
<summary><code>apps/kiosk/index.html/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/kiosk/index.html` | `verify-compliance-copy.mjs`<br/>`verify-kiosk-font-subset.mjs` |

</details>

<details>
<summary><code>apps/kiosk/package.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/kiosk/package.json` | `verify-first-order-live.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs` |

</details>

<details>
<summary><code>apps/kiosk/scripts/</code> — 39 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/kiosk/scripts/extract-service-hub-specs.mjs` | `verify-service-entry-readiness.mjs` |
| `apps/kiosk/scripts/fixtures/unattended-pending-pages.json` | `verify-kiosk-unattended-copy.mjs` |
| `apps/kiosk/scripts/lib/fusion-baseline-contract.mjs` | `verify-fusion-baseline.mjs` |
| `apps/kiosk/scripts/lib/shell-chrome-contract.mjs` | `verify-fusion-shell.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-kiosk-visual-unity.mjs` |
| `apps/kiosk/scripts/lib/visible-copy.mjs` | `verify-kiosk-ai-label-copy.mjs` |
| `apps/kiosk/scripts/tests/boot-ticket-clears-sensitive-session.test.mjs` | `verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/scripts/tests/export-generated-resume-facts.test.mjs` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/scripts/tests/guest-file-proof-draft.test.mjs` | `verify-guest-file-proof.ts` |
| `apps/kiosk/scripts/tests/interview-workbench-model.test.mjs` | `verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/scripts/tests/mask-pii.test.mjs` | `verify-public-screen-mask.mjs` |
| `apps/kiosk/scripts/tests/scan-cleanup-gate.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-create-replay.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-delivery-ack.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-device-recovery.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-device-state.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-pay-gate.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-pay-model.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-rescan-authority.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-session-revoke.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-workbench-model.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/scan-workbench-session-durability.test.mjs` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/scripts/tests/w3a-ai-records.test.mjs` | `verify-w3a-ai-records.mjs` |
| `apps/kiosk/scripts/verify-ai-artifact-print-url-contract.mjs` | `verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/scripts/verify-fusion-home.mjs` | `verify-home-narrow-visual-balance.mjs`<br/>`verify-home-prototype-v1.mjs` |
| `apps/kiosk/scripts/verify-fusion-w5.mjs` | `verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/scripts/verify-job-fit-m1-5-ui.mjs` | `verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/scripts/verify-lightflow-profile-entry.mjs` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/scripts/verify-member-print-orders-ui.mjs` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/scripts/verify-profile-activity-inkpaper.mjs` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/scripts/verify-profile-ai-records-inkpaper.mjs` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/scripts/verify-profile-commercial-first-batch.mjs` | `verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/scripts/verify-profile-documents-inkpaper.mjs` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/scripts/verify-profile-feedback-inkpaper.mjs` | `verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/scripts/verify-profile-inkpaper-home.mjs` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `apps/kiosk/scripts/verify-profile-print-orders-inkpaper.mjs` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/scripts/verify-profile-print-orders-login-smoke.mjs` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/scripts/verify-profile-resumes-notifications-inkpaper.mjs` | `verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/scripts/verify-user-center-wave0.mjs` | `verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/scripts/verify-w4-login-profile-l1.mjs` | `verify-qx-session-lifecycle.mjs` |

</details>

<details>
<summary><code>apps/kiosk/src/</code> — 687 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/kiosk/src/ai/AiDeclarationHost.tsx` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/AiDeclarationNote.tsx` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/AiEvidence.tsx` | `verify-kiosk-ai-label-copy.mjs`<br/>`verify-kiosk-ai-primitives.mjs` |
| `apps/kiosk/src/ai/AiTaskRegion.tsx` | `verify-kiosk-ai-primitives.mjs` |
| `apps/kiosk/src/ai/aiDeclarationCopy.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/aiDeclarationErrors.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/aiDeclarationGate.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/aiDeclarationInstall.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/aiDeclarationSession.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/aiDeclarationVersions.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/aiOutage.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/aiUseKindTable.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/ai/index.ts` | `verify-kiosk-ai-primitives.mjs` |
| `apps/kiosk/src/ai/useAiTask.ts` | `verify-kiosk-ai-primitives.mjs` |
| `apps/kiosk/src/auth/AuthContext.tsx` | `verify-contract-review-session.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-profile-print-orders-login-smoke.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/auth/KioskCapabilityGuard.tsx` | `verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs` |
| `apps/kiosk/src/auth/KioskClearingOverlay.tsx` | `verify-qx-session-lifecycle.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/auth/KioskHandoverGate.tsx` | `verify-kiosk-end-use.mjs`<br/>`verify-profile-documents-inkpaper.mjs` |
| `apps/kiosk/src/auth/KioskPrivacyGuard.tsx` | `verify-fusion-shell.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-kiosk-session-reporting.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-member-login-dialog.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-print-done-truth.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-w3a-ai-records.mjs` |
| `apps/kiosk/src/auth/KioskSessionControlContext.tsx` | `verify-kiosk-end-use.mjs`<br/>`verify-member-session-closure.mjs` |
| `apps/kiosk/src/auth/capability-gate-touch.css` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/auth/kioskClearScope.ts` | `verify-kiosk-end-use.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/auth/kioskEndUse.ts` | `verify-kiosk-end-use.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-print-done-truth.mjs` |
| `apps/kiosk/src/auth/kioskIdleTiming.ts` | `verify-kiosk-end-use.mjs`<br/>`verify-profile-documents-inkpaper.mjs` |
| `apps/kiosk/src/auth/kioskPresence.ts` | `verify-kiosk-end-use.mjs` |
| `apps/kiosk/src/auth/kioskSensitiveSession.ts` | `verify-contract-review-session.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-kiosk-parked-policy.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/auth/memberSessionExpiryExit.ts` | `verify-kiosk-end-use.mjs`<br/>`verify-member-session-closure.mjs` |
| `apps/kiosk/src/auth/returnPath.ts` | `verify-member-session-closure.mjs`<br/>`verify-w4-login-profile-l1.mjs` |
| `apps/kiosk/src/auth/useKioskSessionReporting.ts` | `verify-kiosk-session-reporting.mjs` |
| `apps/kiosk/src/components/FileContentPreview.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-phone-upload-ui.mjs`<br/>`verify-word-conversion-ui.mjs` |
| `apps/kiosk/src/components/FilePreviewDialog.tsx` | `verify-resume-phone-upload-ui.mjs` |
| `apps/kiosk/src/components/KioskDeviceStatusPills.tsx` | `verify-device-status-honest.mjs` |
| `apps/kiosk/src/components/KioskFeedbackDialog.tsx` | `verify-kiosk-feedback-entry.mjs`<br/>`verify-kiosk-unattended-copy.mjs` |
| `apps/kiosk/src/components/PdfCanvasPreview.tsx` | `verify-print-parameter-capability.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/components/hid-guard/KioskHidScanGuard.tsx` | `verify-scan-input-safety.mjs` |
| `apps/kiosk/src/components/hid-guard/hidBurstDetector.ts` | `verify-scan-input-safety.mjs` |
| `apps/kiosk/src/components/kiosk-shell/KioskAppTopbar.tsx` | `verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/src/components/kiosk-shell/KioskFullscreenShell.tsx` | `verify-fusion-w3.mjs`<br/>`verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/components/kiosk-shell/KioskStageFit.tsx` | `verify-fusion-shell.mjs` |
| `apps/kiosk/src/components/qingxu/QxAppNavbar.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w5.mjs` |
| `apps/kiosk/src/components/qingxu/QxPageFrame.tsx` | `verify-kiosk-brand-display.mjs` |
| `apps/kiosk/src/components/qingxu/touch/QxTouchBand.tsx` | `verify-kiosk-brand-display.mjs` |
| `apps/kiosk/src/components/qingxu/touch/QxTouchOverlay.tsx` | `verify-profile-documents-inkpaper.mjs` |
| `apps/kiosk/src/components/qingxu/touch/QxTouchTask.tsx` | `verify-fusion-home.mjs` |
| `apps/kiosk/src/components/qingxu/touch/QxTouchTile.tsx` | `verify-kiosk-frontend-debt.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/copy/miniappLinkCopy.ts` | `verify-kiosk-brand-display.mjs`<br/>`verify-pickup-claim-error-coverage.mjs` |
| `apps/kiosk/src/copy/unattendedCopy.ts` | `verify-kiosk-feedback-entry.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-kiosk-unattended-copy.mjs`<br/>`verify-pickup-claim-error-coverage.mjs`<br/>`verify-resume-decisions.mjs` |
| `apps/kiosk/src/favorites/localFavorites.ts` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-parked-policy.mjs` |
| `apps/kiosk/src/hooks/kioskHomeFreeBadgeReader.ts` | `verify-fusion-home.mjs` |
| `apps/kiosk/src/hooks/useAiAdvisorCallSession.ts` | `verify-ai-requests-terminal-session.mjs`<br/>`verify-assistant-trtc-guard.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-prod-build-config.mjs`<br/>`verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/src/hooks/useApiReadiness.ts` | `verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/hooks/useKioskStageFit.ts` | `verify-fusion-shell.mjs`<br/>`verify-kiosk-visual-unity.mjs` |
| `apps/kiosk/src/hooks/useSmartCampusConfig.ts` | `verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-terminal-device-config.ts` |
| `apps/kiosk/src/hooks/useTerminalDeviceStatus.ts` | `verify-device-status-honest.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-field-safety.mjs`<br/>`verify-kiosk-unattended-copy.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-service-entry-readiness.mjs`<br/>`verify-print-monitor-truth.ts`<br/>`verify-queue-dispatch-printer-status.ts` |
| `apps/kiosk/src/hooks/useToolboxConfig.ts` | `verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-terminal-device-config.ts` |
| `apps/kiosk/src/index.css` | `verify-fusion-shell.mjs`<br/>`verify-kiosk-ai-primitives.mjs`<br/>`verify-kiosk-visual-unity.mjs`<br/>`verify-service-desk-foundation.mjs`<br/>`verify-kiosk-font-subset.mjs` |
| `apps/kiosk/src/layouts/KioskRoot.tsx` | `verify-device-status-honest.mjs`<br/>`verify-fusion-home.mjs`<br/>`verify-fusion-shell.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-fusion-w4.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-kiosk-brand-display.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-kiosk-shell-active-nav.mjs`<br/>`verify-kiosk-visual-unity.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-p39-print-hub-fidelity.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-resume-report-qx.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/layouts/KioskRuntimeRoot.tsx` | `verify-device-status-honest.mjs`<br/>`verify-fusion-shell.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-scan-input-safety.mjs` |
| `apps/kiosk/src/lib/capabilityReasons.ts` | `verify-jobfair-ui.mjs`<br/>`verify-kiosk-frontend-debt.mjs` |
| `apps/kiosk/src/lib/fileName.ts` | `verify-file-display-truth.mjs` |
| `apps/kiosk/src/lib/regions.ts` | `verify-jobfair-ui.mjs` |
| `apps/kiosk/src/lib/url.ts` | `verify-jobfair-ui.mjs` |
| `apps/kiosk/src/main.tsx` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/src/pages/activities/BenefitActivitiesPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/activities/BenefitActivityDetailPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/activities/activities-batch8.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/activities/activities-detail-inkpaper.css` | `verify-fusion-w5.mjs`<br/>`verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/ai-plan/AdvisorArtifactPanels.tsx` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/ai-plan/AdvisorTakeaway.tsx` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/ai-plan/AiPlanPage.tsx` | `verify-fusion-w3.mjs`<br/>`verify-public-screen-mask.mjs` |
| `apps/kiosk/src/pages/ai-plan/advisorArtifactModel.ts` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/ai-plan/styles/advisor-artifact-qx.css` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/assistant/AdvisorCockpit.tsx` | `verify-kiosk-ai-label-copy.mjs` |
| `apps/kiosk/src/pages/assistant/AdvisorConversation.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs` |
| `apps/kiosk/src/pages/assistant/AdvisorTools.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs` |
| `apps/kiosk/src/pages/assistant/AssistantCallPanel.tsx` | `verify-assistant-trtc-guard.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-ai-label-copy.mjs` |
| `apps/kiosk/src/pages/assistant/AssistantHoldToTalk.tsx` | `verify-fusion-w3.mjs`<br/>`verify-kiosk-field-safety.mjs`<br/>`verify-assistant-voice.ts` |
| `apps/kiosk/src/pages/assistant/AssistantPage.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-ai-down-fallbacks.mjs`<br/>`verify-assistant-trtc-guard.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-availability.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-ai-label-copy.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-assistant-voice.ts`<br/>`verify-toolbox-ai-skill-intents.ts` |
| `apps/kiosk/src/pages/assistant/AssistantSessionSummaryBar.tsx` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/assistant/AssistantSheets.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/assistant/AssistantTaskPicker.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs` |
| `apps/kiosk/src/pages/assistant/advisorProvider.ts` | `verify-advisor-provider-gate.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs` |
| `apps/kiosk/src/pages/assistant/advisorScenes.ts` | `verify-advisor-provider-gate.mjs`<br/>`verify-kiosk-ai-label-copy.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs` |
| `apps/kiosk/src/pages/assistant/advisorUserCopy.ts` | `verify-advisor-provider-gate.mjs`<br/>`verify-public-screen-mask.mjs` |
| `apps/kiosk/src/pages/assistant/assistant-advisor.css` | `verify-kiosk-visual-unity.mjs` |
| `apps/kiosk/src/pages/assistant/assistant-qingxu-call.css` | `verify-assistant-trtc-guard.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs` |
| `apps/kiosk/src/pages/assistant/assistant-qingxu-content.css` | `verify-lightflow-k2a-ai-career.mjs` |
| `apps/kiosk/src/pages/assistant/assistant-qingxu-input.css` | `verify-assistant-trtc-guard.mjs`<br/>`verify-lightflow-k2a-ai-career.mjs` |
| `apps/kiosk/src/pages/assistant/assistant-qingxu.css` | `verify-lightflow-k2a-ai-career.mjs`<br/>`verify-profile-feedback-inkpaper.mjs` |
| `apps/kiosk/src/pages/assistant/assistant-touch.css` | `verify-advisor-provider-gate.mjs` |
| `apps/kiosk/src/pages/assistant/assistantLockFromProbe.ts` | `verify-kiosk-ai-availability.mjs` |
| `apps/kiosk/src/pages/assistant/assistantSessionClear.ts` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/assistant/useAssistantChatLock.ts` | `verify-kiosk-ai-availability.mjs` |
| `apps/kiosk/src/pages/auth/LoginPage.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-member-login-dialog.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-print-orders-login-smoke.mjs`<br/>`verify-qr-login-ui.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-user-center-wave0.mjs` |
| `apps/kiosk/src/pages/auth/MobileQrLoginPage.tsx` | `verify-fusion-shell.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-qr-login-ui.mjs` |
| `apps/kiosk/src/pages/auth/ScanQrLoginPanel.tsx` | `verify-lightflow-k1-public-entry.mjs`<br/>`verify-qr-login-ui.mjs` |
| `apps/kiosk/src/pages/auth/accountUserMessage.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-w4-login-profile-l1.mjs` |
| `apps/kiosk/src/pages/auth/components/LoginGatePhoneFields.tsx` | `verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/auth/components/MemberAgreement.tsx` | `verify-lightflow-k1-public-entry.mjs`<br/>`verify-member-login-dialog.mjs` |
| `apps/kiosk/src/pages/auth/components/MemberLoginDialog.tsx` | `verify-lightflow-k1-public-entry.mjs`<br/>`verify-member-login-dialog.mjs` |
| `apps/kiosk/src/pages/auth/components/MemberPhoneLoginPane.tsx` | `verify-lightflow-k1-public-entry.mjs`<br/>`verify-member-login-dialog.mjs` |
| `apps/kiosk/src/pages/auth/hooks/useMemberPhoneLogin.ts` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-member-login-dialog.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-w4-login-profile-l1.mjs`<br/>`verify-legal-doc-version.ts` |
| `apps/kiosk/src/pages/auth/login-touch.css` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/auth/login.css` | `verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/auth/loginGateModel.ts` | `verify-member-session-closure.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-w4-login-profile-l1.mjs` |
| `apps/kiosk/src/pages/auth/mobile-qr-service-desk.css` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/auth/styles/login-dialog.css` | `verify-lightflow-k1-public-entry.mjs`<br/>`verify-member-login-dialog.mjs` |
| `apps/kiosk/src/pages/auth/styles/login-form.css` | `verify-lightflow-k1-public-entry.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/auth/styles/login-keypad.css` | `verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/auth/styles/login-responsive.css` | `verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/auth/styles/login-shell.css` | `verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/campus/CampusInsightsGroups.tsx` | `verify-campus-recruitment-stats.ts` |
| `apps/kiosk/src/pages/campus/CampusPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-page-size.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-activity-logs.ts` |
| `apps/kiosk/src/pages/campus/FreshmanInsightsPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-campus-recruitment-stats.ts` |
| `apps/kiosk/src/pages/campus/components/CampusTabs.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs` |
| `apps/kiosk/src/pages/companies/CompaniesPage.tsx` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/companies/CompanyDetailPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-kiosk-frontend-debt.mjs` |
| `apps/kiosk/src/pages/contract-review/ContractReviewHomePage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-contract-review-session.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/src/pages/contract-review/ContractReviewProcessingPage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-contract-review-session.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs` |
| `apps/kiosk/src/pages/contract-review/ContractReviewResultPage.tsx` | `verify-contract-review-report-print.mjs`<br/>`verify-contract-review-session.mjs`<br/>`verify-kiosk-ai-label-copy.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs` |
| `apps/kiosk/src/pages/contract-review/ContractReviewSessionNotice.tsx` | `verify-contract-review-session.mjs` |
| `apps/kiosk/src/pages/contract-review/contract-review-touch.css` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/contract-review/contract-review.css` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/contract-review/contractReviewReportPrintFlow.ts` | `verify-contract-review-report-print.mjs` |
| `apps/kiosk/src/pages/contract-review/contractReviewSession.ts` | `verify-contract-review-session.mjs`<br/>`verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/copy/copySession.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/errors/KioskRouteErrorPage.tsx` | `verify-kiosk-runtime-error-boundary.mjs` |
| `apps/kiosk/src/pages/help/HelpCenterPage.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-legal-retention-copy.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/src/pages/help/help-service-desk.css` | `verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/home/HomePage.tsx` | `verify-device-status-honest.mjs`<br/>`verify-fusion-home.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-kiosk-visual-unity.mjs`<br/>`verify-member-login-dialog.mjs`<br/>`verify-service-entry-readiness.mjs`<br/>`verify-smart-campus-ui.mjs`<br/>`verify-terminal-device-config.ts` |
| `apps/kiosk/src/pages/home/components/ContinuePanel.tsx` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/home/components/HomeHeroHeader.tsx` | `verify-kiosk-brand-display.mjs` |
| `apps/kiosk/src/pages/home/components/HomeIdentityActions.tsx` | `verify-kiosk-end-use.mjs` |
| `apps/kiosk/src/pages/home/components/HomeTouchView.tsx` | `verify-device-status-honest.mjs`<br/>`verify-fusion-home.mjs`<br/>`verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-kiosk-visual-unity.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-terminal-device-config.ts` |
| `apps/kiosk/src/pages/home/components/ToolboxLaunchModals.tsx` | `verify-fusion-w5.mjs`<br/>`verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-toolbox-launch-events.ts` |
| `apps/kiosk/src/pages/home/components/kioskAppLaunch.ts` | `verify-fusion-w5.mjs`<br/>`verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-smart-campus-ui.mjs` |
| `apps/kiosk/src/pages/home/homeDomainStatus.ts` | `verify-device-status-honest.mjs`<br/>`verify-fusion-home.mjs` |
| `apps/kiosk/src/pages/home/homeTouchCopy.ts` | `verify-fusion-home.mjs` |
| `apps/kiosk/src/pages/home/homeV6Domains.ts` | `verify-fusion-home.mjs`<br/>`verify-home-toolbox-ui.mjs` |
| `apps/kiosk/src/pages/home/hooks/useHomeDeviceStatus.ts` | `verify-prod-build-config.mjs`<br/>`verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/src/pages/home/hooks/useHomeJobFairHighlight.ts` | `verify-fusion-home.mjs` |
| `apps/kiosk/src/pages/home/serviceGroups.ts` | `verify-job-material-library-ui.mjs`<br/>`verify-jobfair-checkin.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-print-entry-source-split.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/home/styles/home-touch.css` | `verify-fusion-home.mjs`<br/>`verify-kiosk-end-use.mjs` |
| `apps/kiosk/src/pages/interview/InterviewReportPage.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-label-copy.mjs`<br/>`verify-lightflow-k2c-interview.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/interview/InterviewReportsPage.tsx` | `verify-fusion-w3.mjs`<br/>`verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/InterviewSessionPage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-k2c-interview.mjs`<br/>`verify-mic-capability-truth.mjs` |
| `apps/kiosk/src/pages/interview/InterviewSetupExtras.tsx` | `verify-lightflow-k2c-interview.mjs`<br/>`verify-guest-file-proof.ts` |
| `apps/kiosk/src/pages/interview/InterviewSetupPage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-availability.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-lightflow-k2c-interview.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-guest-file-proof.ts` |
| `apps/kiosk/src/pages/interview/InterviewShell.tsx` | `verify-fusion-w3.mjs`<br/>`verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/InterviewTipsPage.tsx` | `verify-fusion-w3.mjs`<br/>`verify-lightflow-k2c-interview.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/interview/InterviewWorkbenchPage.tsx` | `verify-fusion-w3.mjs`<br/>`verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/interview-service-desk.css` | `verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/interviewStartControl.ts` | `verify-kiosk-ai-availability.mjs` |
| `apps/kiosk/src/pages/interview/interviewWorkbenchModel.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/interview/interviewWorkbenchSession.ts` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-lightflow-k2c-interview.mjs`<br/>`verify-guest-file-proof.ts` |
| `apps/kiosk/src/pages/interview/session/InterviewAnswerDock.tsx` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-lightflow-k2c-interview.mjs`<br/>`verify-mic-capability-truth.mjs` |
| `apps/kiosk/src/pages/interview/session/InterviewSessionPanels.tsx` | `verify-kiosk-ai-label-copy.mjs`<br/>`verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/session/interviewDeadline.ts` | `verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/session/interviewTurnActions.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/session/types.ts` | `verify-fusion-w3.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/styles/interview-report.css` | `verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/styles/interview-responsive.css` | `verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/styles/interview-session.css` | `verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/styles/interview-shell.css` | `verify-fusion-w3.mjs`<br/>`verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/touch/InterviewHubTouch.tsx` | `verify-lightflow-k2c-interview.mjs` |
| `apps/kiosk/src/pages/interview/useMockInterviewAvailability.ts` | `verify-kiosk-ai-availability.mjs` |
| `apps/kiosk/src/pages/invoice/PhoneInvoicePages.tsx` | `verify-fusion-w6.mjs` |
| `apps/kiosk/src/pages/job-fairs/FairCompaniesPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs` |
| `apps/kiosk/src/pages/job-fairs/FairCompanyDetailPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-page-size.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-activity-logs.ts` |
| `apps/kiosk/src/pages/job-fairs/FairMapPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs` |
| `apps/kiosk/src/pages/job-fairs/FairMaterialsPage.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/job-fairs/FairStatsPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs` |
| `apps/kiosk/src/pages/job-fairs/FairVisitPlanPage.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/job-fairs/JobFairCheckinPage.tsx` | `verify-jobfair-checkin.mjs`<br/>`verify-jobfair-ui.mjs` |
| `apps/kiosk/src/pages/job-fairs/JobFairDetailPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-checkin.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-page-size.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-activity-logs.ts` |
| `apps/kiosk/src/pages/job-fairs/JobFairsPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-jobfairs-terminal-priority.mjs`<br/>`verify-activity-logs.ts`<br/>`verify-campus-recruitment-stats.ts` |
| `apps/kiosk/src/pages/job-fairs/QxFairWorkbench.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-ui.mjs` |
| `apps/kiosk/src/pages/job-fairs/components/FairCalendarPopover.tsx` | `verify-jobfair-ui.mjs` |
| `apps/kiosk/src/pages/job-fairs/components/FairCompanyDetailSections.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-kiosk-frontend-debt.mjs` |
| `apps/kiosk/src/pages/job-fairs/components/FairDetailSections.tsx` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs` |
| `apps/kiosk/src/pages/job-fairs/components/FairVisitPlanSections.tsx` | `verify-jobfair-ui.mjs` |
| `apps/kiosk/src/pages/job-fairs/components/FairWorkbenchBits.tsx` | `verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-ui.mjs` |
| `apps/kiosk/src/pages/job-fairs/components/MapBlock.tsx` | `verify-jobfair-ui.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs` |
| `apps/kiosk/src/pages/job-fairs/components/RegionPicker.tsx` | `verify-jobfair-ui.mjs` |
| `apps/kiosk/src/pages/job-fairs/fairWorkbenchSpecs.ts` | `verify-fair-workbench-qx.mjs`<br/>`verify-jobfair-ui.mjs` |
| `apps/kiosk/src/pages/jobs-fairs-prototype.css` | `verify-fusion-w4.mjs`<br/>`verify-jobfair-ui.mjs` |
| `apps/kiosk/src/pages/jobs/JobDetailPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-job-ai-ui.mjs`<br/>`verify-job-info-ui.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-activity-logs.ts` |
| `apps/kiosk/src/pages/jobs/JobsPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-job-ai-ui.mjs`<br/>`verify-job-info-ui.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs` |
| `apps/kiosk/src/pages/jobs/components/JobAiConsentModal.tsx` | `verify-job-ai-ui.mjs` |
| `apps/kiosk/src/pages/jobs/components/JobAiResultPanel.tsx` | `verify-job-ai-ui.mjs` |
| `apps/kiosk/src/pages/jobs/components/JobDetailSections.tsx` | `verify-fusion-w4.mjs`<br/>`verify-job-ai-ui.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-job-headcount.ts` |
| `apps/kiosk/src/pages/jobs/components/JobsQxChrome.tsx` | `verify-fusion-w4.mjs`<br/>`verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/jobs/components/ResumeSelectModal.tsx` | `verify-job-ai-ui.mjs` |
| `apps/kiosk/src/pages/jobs/components/W4Presentation.tsx` | `verify-fusion-w4.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs` |
| `apps/kiosk/src/pages/jobs/styles/job-detail-qx.css` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/jobs/styles/jobs-list-qx.css` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/jobs/utils/sourceContentTrust.ts` | `verify-job-info-ui.mjs` |
| `apps/kiosk/src/pages/jobs/utils/sourceTrust.ts` | `verify-jobfair-ui.mjs`<br/>`verify-datetime-honesty.mjs` |
| `apps/kiosk/src/pages/legal/LegalDocPage.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-fusion-shell.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-legal-retention-copy.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-self-assessment-consent-source.mjs`<br/>`verify-legal-doc-version.ts` |
| `apps/kiosk/src/pages/legal/LegalDocViews.tsx` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/legal/legal-service-desk.css` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/legal/legalDocModel.ts` | `verify-self-assessment-consent-source.mjs`<br/>`verify-legal-doc-version.ts` |
| `apps/kiosk/src/pages/official-channels/OfficialChannelsPage.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/offline-agencies/OfflineAgenciesPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs`<br/>`verify-backend-p0-contracts.mjs` |
| `apps/kiosk/src/pages/offline-agencies/OfflineAgencyDetailPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-backend-p0-contracts.mjs` |
| `apps/kiosk/src/pages/offline-agencies/OfflineJobDetailPage.tsx` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/placeholders/CampusWelcomePage.tsx` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/placeholders/ErrorOfflinePage.tsx` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/placeholders/MeActivityDetailPage.tsx` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/placeholders/NotificationsPage.tsx` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/placeholders/SessionTimeoutPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/print-scan/AiDownNote.tsx` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print-scan/ConvertImagesPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/print-scan/ConvertImagesPanels.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print-scan/ConvertImagesView.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/src/pages/print-scan/PrintScanFeatureInfoPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-p39-print-hub-fidelity.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/print-scan/PrintScanHomePage.tsx` | `verify-device-status-honest.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-feedback-entry.mjs`<br/>`verify-p39-print-hub-fidelity.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-service-entry-readiness.mjs`<br/>`verify-print-color-duplex-capability.ts` |
| `apps/kiosk/src/pages/print-scan/SignStampPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/print-scan/TouchToolScreen.tsx` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print-scan/askDraft.ts` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print-scan/components/QxPrintHubView.tsx` | `verify-device-status-honest.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-p39-print-hub-fidelity.mjs` |
| `apps/kiosk/src/pages/print-scan/convert-images-model.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/print-scan/printHubContent.ts` | `verify-p39-print-hub-fidelity.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/SignStampBits.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/SignStampGateView.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/SignStampPickView.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/SignStampPreview.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/SignStampStatus.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/SignStampWorkbench.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/constants.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/signStampCopy.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/signStampModel.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/sign-stamp/useSignStampFlow.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/styles/convert-images-qx.css` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print-scan/styles/print-hub-qx.css` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-p39-print-hub-fidelity.mjs` |
| `apps/kiosk/src/pages/print-scan/styles/print-scan-fusion.css` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print-scan/styles/print-scan-uplift.css` | `verify-kiosk-visual-unity.mjs` |
| `apps/kiosk/src/pages/print-scan/styles/sign-stamp-qx.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/print-scan/useXiaoqingAvailability.ts` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/CashierPaymentPanel.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-input-safety.mjs`<br/>`verify-payment-codepay.ts` |
| `apps/kiosk/src/pages/print/DevSandboxControls.tsx` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/PdfPreviewFrame.tsx` | `verify-print-parameter-capability.mjs` |
| `apps/kiosk/src/pages/print/PrintCashierPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-feedback-entry.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-price-single-source.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-scan-input-safety.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-payment-codepay.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-rollout-config.ts` |
| `apps/kiosk/src/pages/print/PrintConfirmPage.tsx` | `verify-device-status-honest.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-legal-retention-copy.mjs`<br/>`verify-pii-redaction-contract.mjs`<br/>`verify-price-single-source.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-print-done-truth.mjs`<br/>`verify-print-entry-source-split.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-wave3-print-aftercare.ts` |
| `apps/kiosk/src/pages/print/PrintDeskPage.tsx` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/PrintDonePage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-kiosk-feedback-entry.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-print-done-truth.mjs`<br/>`verify-print-entry-source-split.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-print-queue-timeout.ts`<br/>`verify-wave3-print-aftercare.ts` |
| `apps/kiosk/src/pages/print/PrintMaterialCheckPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-pii-redaction-contract.mjs`<br/>`verify-print-entry-source-split.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-guest-file-proof.ts` |
| `apps/kiosk/src/pages/print/PrintPickupClaimPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-pickup-claim-error-coverage.mjs`<br/>`verify-print-done-truth.mjs`<br/>`verify-scan-input-safety.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-miniapp-cloud-print-m2.ts` |
| `apps/kiosk/src/pages/print/PrintPreviewPage.tsx` | `verify-device-status-honest.mjs`<br/>`verify-file-display-truth.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-legal-retention-copy.mjs`<br/>`verify-pii-redaction-contract.mjs`<br/>`verify-price-single-source.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-print-entry-source-split.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-print-color-duplex-capability.ts` |
| `apps/kiosk/src/pages/print/PrintProgressPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-print-done-truth.mjs`<br/>`verify-print-entry-source-split.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-print-queue-timeout.ts`<br/>`verify-wave3-print-aftercare.ts` |
| `apps/kiosk/src/pages/print/PrintPrototypeLayout.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-print-parameter-capability.mjs` |
| `apps/kiosk/src/pages/print/PrintUploadPage.tsx` | `verify-device-status-honest.mjs`<br/>`verify-file-display-truth.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-print-entry-source-split.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-service-entry-readiness.mjs`<br/>`verify-word-conversion-ui.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-file-display-truth.ts` |
| `apps/kiosk/src/pages/print/cashierStatus.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-pickup-claim-error-coverage.mjs`<br/>`verify-payment-codepay.ts` |
| `apps/kiosk/src/pages/print/components/MaterialCheckPresentation.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-pii-redaction-contract.mjs` |
| `apps/kiosk/src/pages/print/components/PickupHidGuide.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-pickup-claim-error-coverage.mjs`<br/>`verify-scan-input-safety.mjs` |
| `apps/kiosk/src/pages/print/components/PrintConfirmParts.tsx` | `verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print/components/PrintConfirmView.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-print-parameter-capability.mjs` |
| `apps/kiosk/src/pages/print/components/PrintDoneFailed.tsx` | `verify-print-done-truth.mjs` |
| `apps/kiosk/src/pages/print/components/PrintDoneSections.tsx` | `verify-print-confirm-honest.mjs`<br/>`verify-print-done-truth.mjs` |
| `apps/kiosk/src/pages/print/components/PrintFileDeletionRecords.tsx` | `verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print/components/PrintFileRetentionNotice.tsx` | `verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print/components/PrintPreviewPanel.tsx` | `verify-file-display-truth.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-word-conversion-ui.mjs` |
| `apps/kiosk/src/pages/print/components/PrintProgressHelp.tsx` | `verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print/components/PrintProgressMissing.tsx` | `verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print/components/PrintProgressSections.tsx` | `verify-print-done-truth.mjs` |
| `apps/kiosk/src/pages/print/components/printDoneFailedModel.ts` | `verify-print-done-truth.mjs` |
| `apps/kiosk/src/pages/print/components/printFileRetention.ts` | `verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print/components/printPreviewKind.ts` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/print/file-source/FileSourceBits.tsx` | `verify-file-display-truth.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-print-entry-source-split.mjs` |
| `apps/kiosk/src/pages/print/file-source/FileSourceError.tsx` | `verify-file-display-truth.mjs` |
| `apps/kiosk/src/pages/print/file-source/FileSourcePhone.tsx` | `verify-file-display-truth.mjs` |
| `apps/kiosk/src/pages/print/file-source/FileSourceUsb.tsx` | `verify-file-display-truth.mjs` |
| `apps/kiosk/src/pages/print/file-source/FileSourceView.tsx` | `verify-device-status-honest.mjs`<br/>`verify-file-display-truth.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-print-entry-source-split.mjs`<br/>`verify-runtime-terminal-identity.mjs` |
| `apps/kiosk/src/pages/print/file-source/fileSourceModel.ts` | `verify-file-display-truth.mjs`<br/>`verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/pickupClaimModel.ts` | `verify-pickup-claim-error-coverage.mjs`<br/>`verify-miniapp-cloud-print-m2.ts` |
| `apps/kiosk/src/pages/print/pickupClaimResume.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/print/piiRedaction.ts` | `verify-pii-redaction-contract.mjs` |
| `apps/kiosk/src/pages/print/print-prototype.css` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-visual-unity.mjs`<br/>`verify-print-cta-contrast.mjs` |
| `apps/kiosk/src/pages/print/printConfirmModel.ts` | `verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print/printConfirmQuery.ts` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/printDeskModel.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-pii-redaction-contract.mjs` |
| `apps/kiosk/src/pages/print/printHandoff.ts` | `verify-print-done-truth.mjs` |
| `apps/kiosk/src/pages/print/printHandoffPolicy.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/print/printMaterialSession.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-pii-redaction-contract.mjs`<br/>`verify-print-entry-source-split.mjs` |
| `apps/kiosk/src/pages/print/printProgressModel.ts` | `verify-print-done-truth.mjs`<br/>`verify-print-queue-timeout-copy.cjs`<br/>`verify-print-queue-timeout.ts` |
| `apps/kiosk/src/pages/print/printProgressStatus.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/pages/print/printUsageEstimate.ts` | `verify-file-display-truth.mjs` |
| `apps/kiosk/src/pages/print/styles/file-source-qx.css` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/styles/pickup-claim-qx.css` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/styles/print-cashier.css` | `verify-kiosk-visual-unity.mjs`<br/>`verify-print-cta-contrast.mjs` |
| `apps/kiosk/src/pages/print/styles/print-desk-qx.css` | `verify-print-parameter-capability.mjs` |
| `apps/kiosk/src/pages/print/styles/print-pickup-claim.css` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/styles/print-upload.css` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/print/usePrintConfirmHandoff.ts` | `verify-print-parameter-capability.mjs` |
| `apps/kiosk/src/pages/profile/ProfilePage.tsx` | `verify-data-request-ui.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-w4-login-profile-l1.mjs`<br/>`verify-activity-logs.ts` |
| `apps/kiosk/src/pages/profile/assets/format.ts` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/profile/assets/useMemberAssetCounts.ts` | `verify-profile-inkpaper-home.mjs`<br/>`verify-w4-login-profile-l1.mjs` |
| `apps/kiosk/src/pages/profile/assets/useMemberProfileOverview.ts` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/profile/components/ProfileAssetGrid.tsx` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/components/ProfileContinueCard.tsx` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/components/ProfileEntrySection.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/components/ProfileHeader.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/components/ProfileSessionRecords.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/components/QxMemberNavbar.tsx` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/JobAiSessionRecords.tsx` | `verify-fusion-w5.mjs`<br/>`verify-job-ai-history-privacy-ui.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-ai-records-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/MeListShell.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/MemberLoadMore.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-w3a-ai-records.mjs` |
| `apps/kiosk/src/pages/profile/me/MockInterviewRecords.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/MyActivityPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-activity-inkpaper.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-job-application-track.ts` |
| `apps/kiosk/src/pages/profile/me/MyAiRecordsPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-job-ai-history-privacy-ui.mjs`<br/>`verify-job-fit-m1-5-ui.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-ai-records-inkpaper.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/MyBenefitsPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/MyDocumentsPage.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-file-retention-ui.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-print-done-truth.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-w3a-ai-records.mjs`<br/>`verify-word-conversion-ui.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/profile/me/MyFavoritesPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/MyFeedbackPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/MyNotificationsPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/MyPrintOrdersPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-member-print-orders-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs`<br/>`verify-profile-print-orders-login-smoke.mjs` |
| `apps/kiosk/src/pages/profile/me/MyPrivacyRequestsPage.tsx` | `verify-data-request-ui.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/profile/me/MyResumesPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-w3a-ai-records.mjs` |
| `apps/kiosk/src/pages/profile/me/MySettingsPage.tsx` | `verify-data-request-ui.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-job-ai-history-privacy-ui.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-user-center-wave0.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/profile/me/QaRecords.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-w3a-ai-records.mjs` |
| `apps/kiosk/src/pages/profile/me/activityPresentation.ts` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-activity-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-job-application-track.ts` |
| `apps/kiosk/src/pages/profile/me/aiRecordNavigation.ts` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/components/DocumentConvertAction.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-word-conversion-ui.mjs` |
| `apps/kiosk/src/pages/profile/me/components/PhoneRebindPanel.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-w4-login-profile-l1.mjs` |
| `apps/kiosk/src/pages/profile/me/components/RetentionConfirmOverlay.tsx` | `verify-file-retention-ui.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/components/SettingsConfirm.tsx` | `verify-kiosk-end-use.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/components/documentReprint.ts` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/feedback/FeedbackDetailPanel.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/feedback/FeedbackFormPanel.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/feedback/FeedbackListPanel.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/feedback/aiComplaint.ts` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/feedback/types.ts` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/me-detail-inkpaper.css` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-activity-inkpaper.mjs`<br/>`verify-profile-ai-records-inkpaper.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/orders/MyOrderInvoicePage.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/orders/ServiceOrderRow.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/orders/order-invoice.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/orders/orderInvoiceCopy.ts` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/orders/useMemberServiceOrders.ts` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/orders/useOrderInvoiceSession.ts` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/printOrders/OrderPaymentSummary.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-member-print-orders-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/printOrders/PendingPickupSection.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/printOrders/PickupCodePanel.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-member-print-orders-ui.mjs`<br/>`verify-pickup-claim-error-coverage.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/printOrders/__fixtures__/member-print-orders-login-smoke.json` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-login-smoke.mjs` |
| `apps/kiosk/src/pages/profile/me/printOrders/paymentCopy.ts` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-member-print-orders-ui.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/printOrders/pendingPickupExits.ts` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/printOrders/statusRefresh.ts` | `verify-fusion-w5.mjs`<br/>`verify-member-print-orders-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/qx/QxMeChrome.tsx` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/qx/QxMeStateBits.tsx` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/benefits-qx.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/feedback-qx.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/me-assets.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/me-detail-base.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/me-orders.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/me-records.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/me-settings-feedback.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/member-records-qx.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/notifications-qx.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/privacy-qx.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/qx-me-shared.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-ai-records-inkpaper.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/me/styles/settings-qx2.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/me/useMemberCursorPage.ts` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/profile-inkpaper.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/profile-lightflow-directory.css` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/profile-lightflow-shell.css` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/profile-lightflow-state.css` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/profileEntries.ts` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-profile-entry.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-user-center-wave0.mjs` |
| `apps/kiosk/src/pages/profile/profileTypes.ts` | `verify-fusion-w5.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/styles/profile-qx.css` | `verify-lightflow-profile-entry.mjs`<br/>`verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/touch/MeIllus.tsx` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/touch/MeKit.tsx` | `verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs` |
| `apps/kiosk/src/pages/profile/touch/MeStatePacks.tsx` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/touch/MeTouchShell.tsx` | `verify-fusion-w5.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/profile/touch/me-pages.css` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/touch/me-states.css` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/touch/me-tokens.css` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/touch/me-touch.css` | `verify-profile-inkpaper-home.mjs`<br/>`verify-w3a-ai-records.mjs` |
| `apps/kiosk/src/pages/profile/touch/meGatePage.ts` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/profile/touch/meTouchStatus.ts` | `verify-profile-inkpaper-home.mjs` |
| `apps/kiosk/src/pages/public-touch/PublicBlocks.tsx` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/CampusServicePage.tsx` | `verify-kiosk-frontend-debt.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/RecruitDoors.tsx` | `verify-kiosk-frontend-debt.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/RecruitTouchFrame.tsx` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/RtAskCard.tsx` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/RtFrame.tsx` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/RtHelpLine.tsx` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/RtRibbon.tsx` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/SocialHubPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/recruitErrorText.ts` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/recruitment-touch/useRecruitmentAvailability.ts` | `verify-kiosk-frontend-debt.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/renshi/EligibilityPanel.tsx` | `verify-kiosk-parked-policy.mjs`<br/>`verify-policy-eligibility-ui.mjs` |
| `apps/kiosk/src/pages/renshi/EligibilityResults.tsx` | `verify-kiosk-parked-policy.mjs`<br/>`verify-policy-eligibility-ui.mjs` |
| `apps/kiosk/src/pages/renshi/NoticePanel.tsx` | `verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/PolicyCategoryList.tsx` | `verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/PolicyDetail.tsx` | `verify-fusion-w4.mjs`<br/>`verify-kiosk-parked-policy.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/PolicyNotices.tsx` | `verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/PolicyPanel.tsx` | `verify-kiosk-parked-policy.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/PolicyTouchLayout.tsx` | `verify-fusion-w4.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/PolicyUnavailable.tsx` | `verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/RegisterPanel.tsx` | `verify-kiosk-parked-policy.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/RenshiPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-kiosk-parked-policy.mjs`<br/>`verify-policy-eligibility-ui.mjs`<br/>`verify-renshi-policy-ui.mjs`<br/>`verify-activity-logs.ts` |
| `apps/kiosk/src/pages/renshi/SocialPanel.tsx` | `verify-kiosk-parked-policy.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/builtinData.ts` | `verify-kiosk-parked-policy.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/components.tsx` | `verify-policy-eligibility-ui.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/eligibilityOutcome.ts` | `verify-kiosk-parked-policy.mjs`<br/>`verify-policy-eligibility-ui.mjs` |
| `apps/kiosk/src/pages/renshi/policyFocus.tsx` | `verify-kiosk-parked-policy.mjs` |
| `apps/kiosk/src/pages/renshi/policyModel.ts` | `verify-kiosk-parked-policy.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/policySearchModel.ts` | `verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/renshi-eligibility-qx.css` | `verify-kiosk-parked-policy.mjs`<br/>`verify-policy-eligibility-ui.mjs` |
| `apps/kiosk/src/pages/renshi/renshi-narrow-qx.css` | `verify-kiosk-parked-policy.mjs` |
| `apps/kiosk/src/pages/renshi/renshi-touch.css` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/renshi/shared.ts` | `verify-policy-eligibility-ui.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/renshi/usePolicyFocus.ts` | `verify-kiosk-parked-policy.mjs`<br/>`verify-renshi-policy-ui.mjs` |
| `apps/kiosk/src/pages/resume/CareerPlanPage.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-ai-label-copy.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2a-career.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-w3a-ai-records.mjs` |
| `apps/kiosk/src/pages/resume/GeneratePreviewChrome.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/JobFitActionsPage.tsx` | `verify-fusion-w3.mjs`<br/>`verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs` |
| `apps/kiosk/src/pages/resume/JobFitPage.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-fusion-shell.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/resume/JobMaterialLibraryPage.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/resume/ResumeGeneratePage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/resume/ResumeGeneratePreviewPage.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/ResumeOptimizeComparePage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/ResumeOptimizePage.tsx` | `verify-fusion-w3.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-resume-decisions.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-phone-upload-ui.mjs` |
| `apps/kiosk/src/pages/resume/ResumeParsePage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-guest-file-proof.ts` |
| `apps/kiosk/src/pages/resume/ResumeReportPage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-label-copy.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/ResumeSourcePage.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-public-screen-mask.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-phone-upload-ui.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-word-conversion-ui.mjs` |
| `apps/kiosk/src/pages/resume/ResumeTemplateLibraryPage.tsx` | `verify-fusion-w3.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/resume/SelfAssessmentFlow.tsx` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-down-fallbacks.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-ai-label-copy.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-resume-phone-upload-ui.mjs`<br/>`verify-self-assessment-consent-source.mjs`<br/>`verify-w3a-ai-records.mjs`<br/>`verify-compliance.ts` |
| `apps/kiosk/src/pages/resume/aiResumeSession.ts` | `verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/resume/components/DiagnosisDirectionForm.tsx` | `verify-fusion-w3.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/OptimizedResumeEditor.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/ResumeDiagnosisFailExits.tsx` | `verify-ai-down-fallbacks.mjs` |
| `apps/kiosk/src/pages/resume/components/ResumeGenerateReview.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/ResumeLayoutControls.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/ResumeTranscriptConfirmDialog.tsx` | `verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/ResumeUsbImportPanel.tsx` | `verify-resume-phone-upload-ui.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/resume/components/ResumeVoiceInputButton.tsx` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/career-plan/CareerPlanExistingMaterials.tsx` | `verify-fusion-w3.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2a-career.mjs` |
| `apps/kiosk/src/pages/resume/components/career-plan/CareerPlanGenerateKey.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/components/career-plan/CareerPlanSection.tsx` | `verify-kiosk-ai-label-copy.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2a-career.mjs` |
| `apps/kiosk/src/pages/resume/components/career-plan/CareerPlanSelfAssessmentExcluded.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/components/career-plan/careerPlanGenerateCopy.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-compare/ResumeCompareBatchBar.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-compare/ResumeCompareCard.tsx` | `verify-kiosk-ai-label-copy.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-compare/ResumeCompareCustomEditor.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-compare/ResumeCompareDraft.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-compare/ResumeCompareState.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-compare/resumeCompareModel.ts` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/CompareDecisionsApplyDialog.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/OptimizeOverview.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/ResumeAigcBadge.tsx` | `verify-kiosk-ai-label-copy.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/ResumeExportResult.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/ResumeFactConfirmDialog.tsx` | `verify-public-screen-mask.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/ResumeFormatChooser.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/ResumePricingBar.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/ResumeVersionsPanel.tsx` | `verify-ai-artifact-print-url-contract.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/constants.ts` | `verify-kiosk-ai-label-copy.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/facts.ts` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/generatePreviewQuery.ts` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/optimizeQuery.ts` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/optimizeStateCopy.ts` | `verify-resume-decisions.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/resumeDecisions.ts` | `verify-resume-decisions.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/resumeEntryTitles.ts` | `verify-resume-decisions.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/useCompareDecisionsReturn.ts` | `verify-resume-decisions.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/useOptimizeLoad.ts` | `verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-llm-timeout-concurrency.ts` |
| `apps/kiosk/src/pages/resume/components/resume-deliver/useResumeExportPricing.ts` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-report/ResumeReportActions.tsx` | `verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-report/ResumeReportBody.tsx` | `verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-report/ResumeReportExits.tsx` | `verify-ai-down-fallbacks.mjs`<br/>`verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-report/ResumeReportStates.tsx` | `verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/components/resume-report/ResumeReportTakeaway.tsx` | `verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/components/self-assessment/SelfAssessmentConsentKit.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/components/self-assessment/SelfAssessmentQxKit.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/hooks/useResumeLayout.ts` | `verify-fusion-w3.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/hooks/useRouteIdentityGuard.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/job-fit-qx.css` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/jobFit-inkpaper.css` | `verify-fusion-w3.mjs`<br/>`verify-job-fit-m1-5-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/AnonymousJobFitConsentCard.tsx` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/AnonymousJobFitConsentDialog.tsx` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/DecisionSummaryBar.tsx` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/FitSkillMap.tsx` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/GapActionCards.tsx` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/JobFitQxStates.tsx` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/MemberJobFitConsentCard.tsx` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/ResumeRewriteCard.tsx` | `verify-job-fit-m1-5-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/jobFitQxKit.tsx` | `verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2a-career.mjs` |
| `apps/kiosk/src/pages/resume/jobFit/jobFitResultSpec.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/jobMaterialDraft.ts` | `verify-fusion-w3.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/resume/resume-authoring-lightflow.css` | `verify-lightflow-k2b-ai-resume.mjs` |
| `apps/kiosk/src/pages/resume/resume-decision-qx.css` | `verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2a-career.mjs` |
| `apps/kiosk/src/pages/resume/resume-diagnosis-lightflow.css` | `verify-lightflow-k2b-ai-resume.mjs` |
| `apps/kiosk/src/pages/resume/resume-fusion-youth.css` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/resume/resume-generate-qx.css` | `verify-lightflow-k2b-ai-resume.mjs` |
| `apps/kiosk/src/pages/resume/resume-library-lightflow.css` | `verify-lightflow-k2b-ai-resume.mjs` |
| `apps/kiosk/src/pages/resume/resume-materials-qx.css` | `verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs` |
| `apps/kiosk/src/pages/resume/resume-optimize-qx.css` | `verify-lightflow-k2b-ai-resume.mjs` |
| `apps/kiosk/src/pages/resume/resume-r1-qx2.css` | `verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/resume-report-fixture.ts` | `verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/resume-report-model.ts` | `verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/resume-report-qx.css` | `verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/resume-templates-qx.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/resume-triage-panels-qx.css` | `verify-lightflow-k2b-ai-resume.mjs` |
| `apps/kiosk/src/pages/resume/resume-triage-qx.css` | `verify-lightflow-k2b-ai-resume.mjs` |
| `apps/kiosk/src/pages/resume/resumeGenerateDraft.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/resume/self-assessment-lightflow.css` | `verify-compliance.ts` |
| `apps/kiosk/src/pages/resume/self-assessment-qx.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/selfAssessmentConsent.ts` | `verify-kiosk-parked-core4.mjs`<br/>`verify-self-assessment-consent-source.mjs` |
| `apps/kiosk/src/pages/resume/selfAssessmentInterpretation.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/selfAssessmentSession.ts` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-self-assessment-consent-source.mjs` |
| `apps/kiosk/src/pages/resume/styles/resume-fusion-authoring.css` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/resume/styles/resume-fusion-common.css` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/resume/styles/resume-fusion-diagnosis.css` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/resume/styles/resume-fusion-job-fit.css` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/resume/styles/resume-fusion-library.css` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/resume/touch/OptimizeEditView.tsx` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/touch/OptimizeExportView.tsx` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/touch/ResumeMaterialsTouch.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/touch/ResumeReadingView.tsx` | `verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/touch/ResumeSourceWhere.tsx` | `verify-public-screen-mask.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-phone-upload-ui.mjs`<br/>`verify-word-conversion-ui.mjs` |
| `apps/kiosk/src/pages/resume/touch/ResumeStates.tsx` | `verify-kiosk-parked-core4.mjs`<br/>`verify-lightflow-k2a-career.mjs` |
| `apps/kiosk/src/pages/resume/touch/ResumeTouchFrame.tsx` | `verify-job-fit-m1-5-ui.mjs` |
| `apps/kiosk/src/pages/resume/touch/SaResultParts.tsx` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/touch/compare.css` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/touch/direction.css` | `verify-fusion-w3.mjs` |
| `apps/kiosk/src/pages/resume/touch/edit.css` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/touch/report.css` | `verify-ai-down-fallbacks.mjs`<br/>`verify-resume-report-qx.mjs` |
| `apps/kiosk/src/pages/resume/touch/resume-fit.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/touch/resume-materials-touch.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/touch/resume-sa.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/touch/resume-states.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/touch/resume-templates.css` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/touch/saActItems.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/pages/resume/touch/source.css` | `verify-fusion-w3.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/pages/resume/useSelfAssessmentConsentBundle.ts` | `verify-kiosk-parked-core4.mjs`<br/>`verify-self-assessment-consent-source.mjs` |
| `apps/kiosk/src/pages/resume/useSelfAssessmentIdleExit.ts` | `verify-kiosk-parked-core4.mjs`<br/>`verify-resume-phone-upload-ui.mjs` |
| `apps/kiosk/src/pages/scan/ScanDeviceDonePage.tsx` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanDeviceSettingsPage.tsx` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/scan/ScanHowPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanProgressPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/scan/ScanResultExitRow.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanResultFailedView.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanResultPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanResultPreviewBlock.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanSettingsPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-scan-quiet-period.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/scan/ScanSettingsStatusView.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-quiet-period.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanStartPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanWorkbenchChrome.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/ScanWorkbenchPage.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanCleanupGate.ts` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanCreateReplay.ts` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanDeliveryAck.ts` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanGuestWays.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanHowContinue.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/scan/scanMaterials.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/pages/scan/scanOutputFormat.ts` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanProbeCopy.ts` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/scan/scanRescanRecovery.ts` | `verify-scan-quiet-period.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanResultModel.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanSessionRevoke.ts` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanSettingsModel.ts` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanSettingsTeardown.ts` | `verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanWorkbenchModel.ts` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/scanWorkbenchSession.ts` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/styles/scan-fusion.css` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/scan/styles/scan-workbench-qx.css` | `verify-fusion-w2-print-scan.mjs` |
| `apps/kiosk/src/pages/scan/useScanResultExits.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-print-done-truth.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/useScanResultRescan.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-scan-session-truth.mjs` |
| `apps/kiosk/src/pages/scan/useScanSessionCreate.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-scan-quiet-period.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/scan/useScanSettingsActions.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/scan/useScanSettingsDeliveryAck.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/scan/useScanSettingsExpiry.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/scan/useScanSettingsState.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/pages/screensaver/ScreensaverPage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-scan-session-truth.mjs`<br/>`verify-screensaver-empty-shell.mjs` |
| `apps/kiosk/src/pages/screensaver/StandbyView.tsx` | `verify-kiosk-brand-display.mjs`<br/>`verify-qx-session-lifecycle.mjs`<br/>`verify-screensaver-empty-shell.mjs` |
| `apps/kiosk/src/pages/screensaver/screensaver-service-desk.css` | `verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/screensaver/standbyModel.ts` | `verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/service-hubs/PolicyTouchHub.tsx` | `verify-kiosk-parked-policy.mjs`<br/>`verify-renshi-policy-ui.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/service-hubs/QxServiceHubPage.tsx` | `verify-kiosk-frontend-debt.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/service-hubs/policy-touch.css` | `verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/service-hubs/serviceHubModel.ts` | `verify-kiosk-frontend-debt.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/service-hubs/serviceHubSpecs.ts` | `extract-service-hub-specs.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-kiosk-parked-policy.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/service-hubs/styles/service-hub-qx.css` | `verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/pages/session-guard/SessionGuardView.tsx` | `verify-fusion-w5.mjs`<br/>`verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/session-guard/sessionGuardModel.ts` | `verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/session-guard/styles/session-guard-qx.css` | `verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/session-resume/SessionResumePage.tsx` | `verify-member-session-closure.mjs`<br/>`verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/session-resume/SessionResumeView.tsx` | `verify-fusion-w5.mjs`<br/>`verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/session-resume/sessionResumeModel.ts` | `verify-member-session-closure.mjs`<br/>`verify-qx-session-lifecycle.mjs` |
| `apps/kiosk/src/pages/smart-campus/FreshmanInsightsPage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-smart-campus-ui.mjs` |
| `apps/kiosk/src/pages/smart-campus/SmartCampusGuard.tsx` | `verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-smart-campus-ui.mjs` |
| `apps/kiosk/src/pages/smart-campus/SmartCampusHomePage.tsx` | `verify-fusion-w4.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-smart-campus-ui.mjs` |
| `apps/kiosk/src/pages/smart-campus/SmartCampusServicePage.tsx` | `verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-smart-campus-ui.mjs` |
| `apps/kiosk/src/pages/smart-campus/SmartCampusWelcomePage.tsx` | `verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-smart-campus-ui.mjs` |
| `apps/kiosk/src/pages/smart-campus/smart-campus-touch.css` | `verify-fusion-w5.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs` |
| `apps/kiosk/src/pages/styles/campus-policy-fusion.css` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/styles/jobs-companies-fusion.css` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/styles/jobs-fairs-foundation.css` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/pages/toolbox/ToolboxZonePage.tsx` | `verify-fusion-w5.mjs`<br/>`verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-smart-campus-ui.mjs`<br/>`verify-terminal-device-config.ts` |
| `apps/kiosk/src/pages/toolbox/toolbox-zone.css` | `verify-fusion-w5.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs` |
| `apps/kiosk/src/pages/upload/KioskCodeEntryPage.tsx` | `verify-fusion-shell.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/upload/PhoneUploadPage.tsx` | `verify-fusion-shell.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-kiosk-field-safety.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-resume-phone-upload-ui.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-word-conversion-ui.mjs` |
| `apps/kiosk/src/pages/upload/components/UploadSessionQrPanel.tsx` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-public-screen-mask.mjs`<br/>`verify-resume-phone-upload-ui.mjs` |
| `apps/kiosk/src/pages/upload/hooks/useUploadSession.ts` | `verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w5.mjs` |
| `apps/kiosk/src/pages/upload/kiosk-code-entry.css` | `verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/upload/phone-upload-service-desk.css` | `verify-fusion-w5.mjs`<br/>`verify-lightflow-k1-public-entry.mjs` |
| `apps/kiosk/src/pages/upload/phoneUploadModel.ts` | `verify-resume-phone-upload-ui.mjs` |
| `apps/kiosk/src/routes/index.tsx` | `verify-advisor-provider-gate.mjs`<br/>`verify-data-request-ui.mjs`<br/>`verify-fusion-baseline.mjs`<br/>`verify-fusion-shell.mjs`<br/>`verify-fusion-w2-print-scan.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-fusion-w4.mjs`<br/>`verify-fusion-w5.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-home-toolbox-ui.mjs`<br/>`verify-job-material-library-ui.mjs`<br/>`verify-jobfair-checkin.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs`<br/>`verify-lightflow-k1-public-entry.mjs`<br/>`verify-lightflow-k2b-ai-resume.mjs`<br/>`verify-print-parameter-capability.mjs`<br/>`verify-profile-activity-inkpaper.mjs`<br/>`verify-profile-ai-records-inkpaper.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-documents-inkpaper.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-inkpaper.mjs`<br/>`verify-qr-login-ui.mjs`<br/>`verify-resume-phone-upload-ui.mjs`<br/>`verify-smart-campus-ui.mjs`<br/>`verify-visual-evidence-manifest.mjs`<br/>`frontend.mjs` |
| `apps/kiosk/src/routes/parkedRoutes.ts` | `verify-kiosk-parked-core4.mjs` |
| `apps/kiosk/src/services/api/activity.ts` | `verify-jobfair-checkin.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-profile-activity-inkpaper.mjs`<br/>`verify-activity-logs.ts` |
| `apps/kiosk/src/services/api/advisor.ts` | `verify-ai-requests-terminal-session.mjs` |
| `apps/kiosk/src/services/api/ai.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-guest-file-proof.ts` |
| `apps/kiosk/src/services/api/aiHttpAdapter.ts` | `verify-ai-requests-terminal-session.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-resume-export-facts-contract.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-llm-timeout-concurrency.ts` |
| `apps/kiosk/src/services/api/aiMockAdapter.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-toolbox-ai-skill-intents.ts` |
| `apps/kiosk/src/services/api/aiSessionForget.ts` | `verify-ai-requests-terminal-session.mjs` |
| `apps/kiosk/src/services/api/benefitActivities.ts` | `verify-kiosk-parked-core4.mjs`<br/>`verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/campusRecruitmentStats.ts` | `verify-campus-recruitment-stats.ts` |
| `apps/kiosk/src/services/api/careerPlan.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-requests-terminal-session.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/client.ts` | `verify-production-real-services.mjs`<br/>`verify-deploy-gates-in-sync.mjs` |
| `apps/kiosk/src/services/api/companies.ts` | `verify-companies.ts` |
| `apps/kiosk/src/services/api/contractReview.ts` | `verify-ai-requests-terminal-session.mjs`<br/>`verify-contract-review-report-print.mjs`<br/>`verify-contract-review-session.mjs`<br/>`verify-kiosk-visible-actions-truth.mjs`<br/>`verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/documentConversion.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-word-conversion-ui.mjs` |
| `apps/kiosk/src/services/api/fairVisitPlan.ts` | `verify-ai-requests-terminal-session.mjs`<br/>`verify-jobfair-commercial-closure.mjs`<br/>`verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/services/api/filesHttpAdapter.ts` | `verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/filesMockAdapter.ts` | `verify-file-retention-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/services/api/httpAdapter.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-fusion-w4.mjs`<br/>`verify-jobfair-ui.mjs`<br/>`verify-pickup-claim-error-coverage.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/services/api/index.ts` | `verify-job-ai-ui.mjs`<br/>`verify-job-material-library-ui.mjs` |
| `apps/kiosk/src/services/api/interview.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-requests-terminal-session.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-guest-file-proof.ts` |
| `apps/kiosk/src/services/api/jobAi.ts` | `verify-job-ai-history-privacy-ui.mjs`<br/>`verify-job-ai-ui.mjs` |
| `apps/kiosk/src/services/api/jobAiHttpAdapter.ts` | `verify-ai-requests-terminal-session.mjs`<br/>`verify-job-ai-history-privacy-ui.mjs`<br/>`verify-job-ai-ui.mjs` |
| `apps/kiosk/src/services/api/jobApplications.ts` | `verify-job-application-track.ts` |
| `apps/kiosk/src/services/api/jobFairs.ts` | `verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/services/api/jobFit.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-requests-terminal-session.mjs`<br/>`verify-job-fit-m1-5-ui.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-parked-core4.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/services/api/jobHttpAdapter.ts` | `verify-job-info-ui.mjs` |
| `apps/kiosk/src/services/api/jobMaterials.ts` | `verify-job-material-library-ui.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/services/api/kioskCapabilityValidation.ts` | `verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs` |
| `apps/kiosk/src/services/api/kioskFeedback.ts` | `verify-kiosk-feedback-entry.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/services/api/materials.ts` | `verify-member-session-closure.mjs`<br/>`verify-guest-file-proof.ts`<br/>`verify-material-task-token-transport.ts` |
| `apps/kiosk/src/services/api/memberAssets.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-file-retention-ui.mjs`<br/>`verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/memberFavorites.ts` | `verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/memberFeedback.ts` | `verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/memberNotifications.ts` | `verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/memberPrintOrders.ts` | `verify-member-session-closure.mjs`<br/>`verify-profile-print-orders-login-smoke.mjs` |
| `apps/kiosk/src/services/api/memberPrivacy.ts` | `verify-data-request-ui.mjs` |
| `apps/kiosk/src/services/api/mockAdapter.ts` | `verify-profile-commercial-first-batch.mjs` |
| `apps/kiosk/src/services/api/offlineAgencies.ts` | `verify-fusion-w4.mjs` |
| `apps/kiosk/src/services/api/pendingTasks.ts` | `verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/api/policies.ts` | `verify-policy-scope.ts` |
| `apps/kiosk/src/services/api/policy-eligibility.ts` | `verify-kiosk-parked-policy.mjs`<br/>`verify-policy-eligibility-ui.mjs` |
| `apps/kiosk/src/services/api/policyChecklist.ts` | `verify-policy-scope.ts` |
| `apps/kiosk/src/services/api/printConversion.ts` | `verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/services/api/printScanCapabilities.ts` | `verify-prod-build-config.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-service-entry-readiness.mjs` |
| `apps/kiosk/src/services/api/printSign.ts` | `verify-kiosk-parked-core4.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/services/api/scanTasks.ts` | `verify-scan-session-truth.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/services/api/screensaver.ts` | `verify-kiosk-field-safety.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-print-scan-first-release.ts` |
| `apps/kiosk/src/services/api/selfAssessment.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-requests-terminal-session.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-frontend-debt.mjs`<br/>`verify-self-assessment-consent-source.mjs`<br/>`verify-compliance.ts`<br/>`verify-self-assessment-append-file-scope.ts` |
| `apps/kiosk/src/services/api/terminalConfig.ts` | `verify-home-toolbox-ui.mjs`<br/>`verify-print-scan-first-release.ts`<br/>`verify-terminal-device-config.ts` |
| `apps/kiosk/src/services/api/throwHttpError.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/services/api/toolboxLaunchEvents.ts` | `verify-home-toolbox-ui.mjs`<br/>`verify-kiosk-parked-toolbox-campus.mjs`<br/>`verify-toolbox-launch-events.ts` |
| `apps/kiosk/src/services/api/uploadSessions.ts` | `verify-resume-phone-upload-ui.mjs` |
| `apps/kiosk/src/services/api/userErrorMessage.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-kiosk-runtime-error-boundary.mjs`<br/>`verify-kiosk-unattended-copy.mjs`<br/>`verify-pickup-claim-error-coverage.mjs`<br/>`verify-print-confirm-honest.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-miniapp-cloud-print-m2.ts` |
| `apps/kiosk/src/services/assistantDraft.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/services/auth/legalConsentVersions.ts` | `verify-legal-doc-version.ts` |
| `apps/kiosk/src/services/auth/memberAuthApi.ts` | `verify-ai-requests-terminal-session.mjs`<br/>`verify-backend-error-copy-coverage.mjs`<br/>`verify-member-session-closure.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-w4-login-profile-l1.mjs`<br/>`verify-legal-doc-version.ts` |
| `apps/kiosk/src/services/auth/memberAuthDevice.ts` | `verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/auth/memberQrLoginApi.ts` | `verify-qr-login-ui.mjs` |
| `apps/kiosk/src/services/auth/memberSessionEvents.ts` | `verify-member-session-closure.mjs` |
| `apps/kiosk/src/services/files/usbImportApi.ts` | `verify-resume-phone-upload-ui.mjs`<br/>`verify-no-raw-error-render.mjs` |
| `apps/kiosk/src/services/print/localPrintWakeApi.ts` | `verify-print-confirm-honest.mjs` |
| `apps/kiosk/src/services/print/paymentApi.ts` | `verify-print-confirm-honest.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-payment-codepay.ts` |
| `apps/kiosk/src/services/print/priceConfigApi.ts` | `verify-price-single-source.mjs` |
| `apps/kiosk/src/services/print/printJobsApi.ts` | `verify-print-confirm-honest.mjs`<br/>`verify-prod-build-config.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-print-scan-first-release.ts` |
| `apps/kiosk/src/services/resumeParseIntent.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/services/serviceTrip.ts` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/services/terminalAuth.ts` | `verify-ai-requests-terminal-session.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-kiosk-end-use.mjs`<br/>`verify-runtime-terminal-identity.mjs`<br/>`verify-terminal-session-self-heal.mjs` |
| `apps/kiosk/src/services/terminalSessionRecovery.ts` | `verify-ai-requests-terminal-session.mjs`<br/>`verify-kiosk-ai-declaration.mjs`<br/>`verify-terminal-session-self-heal.mjs` |
| `apps/kiosk/src/styles/ai-primitives.css` | `verify-kiosk-ai-primitives.mjs` |
| `apps/kiosk/src/styles/fonts/source-han.css` | `verify-kiosk-font-subset.mjs` |
| `apps/kiosk/src/styles/kiosk-stage-fit.css` | `verify-kiosk-visual-unity.mjs` |
| `apps/kiosk/src/styles/kiosk-uplift.css` | `verify-kiosk-visual-unity.mjs` |
| `apps/kiosk/src/styles/prototype-v1.css` | `verify-kiosk-visual-unity.mjs` |
| `apps/kiosk/src/styles/qingxu/primitives.css` | `verify-kiosk-ai-declaration.mjs` |
| `apps/kiosk/src/styles/qingxu/tokens.css` | `verify-kiosk-font-subset.mjs` |
| `apps/kiosk/src/styles/qingxu/touch-hero.css` | `verify-fusion-home.mjs` |
| `apps/kiosk/src/styles/qingxu/touch.css` | `verify-fusion-home.mjs` |
| `apps/kiosk/src/styles/warm-professional-override.css` | `verify-device-status-honest.mjs`<br/>`verify-kiosk-visual-unity.mjs` |
| `apps/kiosk/src/utils/maskPii.ts` | `verify-advisor-provider-gate.mjs`<br/>`verify-public-screen-mask.mjs`<br/>`verify-w4-login-profile-l1.mjs` |
| `apps/kiosk/src/utils/micCapability.ts` | `verify-mic-capability-truth.mjs` |
| `apps/kiosk/src/utils/wavRecorder.ts` | `verify-resume-diagnosis-flow-ui.mjs` |
| `apps/kiosk/src/vite-env.d.ts` | `verify-assistant-trtc-guard.mjs` |

</details>

<details>
<summary><code>apps/kiosk/tests/</code> — 15 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/kiosk/tests/fixtures/fusion-w4-api.ts` | `verify-fusion-w4.mjs` |
| `apps/kiosk/tests/interaction/ai-resume-journey.spec.ts` | `run-interaction-journey.mjs` |
| `apps/kiosk/tests/visual/fixtures/fusion-w6-api.ts` | `verify-fusion-w4.mjs`<br/>`verify-fusion-w6.mjs` |
| `apps/kiosk/tests/visual/fixtures/fusion-w6-route-cases.ts` | `verify-fusion-shell.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-print-done-truth.mjs` |
| `apps/kiosk/tests/visual/fixtures/kiosk-p1-visual-evidence-targets.ts` | `verify-visual-evidence-manifest.mjs` |
| `apps/kiosk/tests/visual/fusion-self-assessment-flow.spec.ts` | `verify-fusion-w3.mjs` |
| `apps/kiosk/tests/visual/fusion-w2-print.spec.ts` | `verify-fusion-w6.mjs`<br/>`verify-print-color-duplex-capability.ts` |
| `apps/kiosk/tests/visual/fusion-w2-scan.spec.ts` | `verify-fusion-w6.mjs` |
| `apps/kiosk/tests/visual/fusion-w3.spec.ts` | `verify-fusion-w3.mjs` |
| `apps/kiosk/tests/visual/fusion-w4.spec.ts` | `verify-fusion-w4.mjs` |
| `apps/kiosk/tests/visual/fusion-w5.spec.ts` | `verify-fusion-w6.mjs` |
| `apps/kiosk/tests/visual/fusion-w6-routes.spec.ts` | `verify-fusion-w6.mjs` |
| `apps/kiosk/tests/visual/print-done-truth.spec.ts` | `verify-print-done-truth.mjs` |
| `apps/kiosk/tests/visual/route-manifest.ts` | `verify-fusion-baseline.mjs`<br/>`verify-fusion-w3.mjs`<br/>`verify-fusion-w6.mjs`<br/>`verify-visual-evidence-manifest.mjs` |
| `apps/kiosk/tests/w1-a-build-mode.test.mjs` | `verify-runtime-terminal-identity.mjs` |

</details>

<details>
<summary><code>apps/kiosk/vite.config.ts/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/kiosk/vite.config.ts` | `verify-deploy-vite-env-coverage.mjs` |

</details>

<details>
<summary><code>apps/miniapp/app.js/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/miniapp/app.js` | `verify-miniapp-static.mjs` |

</details>

<details>
<summary><code>apps/miniapp/app.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/miniapp/app.json` | `verify-miniapp-static.mjs`<br/>`verify-miniapp-review-backend.ts` |

</details>

<details>
<summary><code>apps/miniapp/custom-tab-bar/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/miniapp/custom-tab-bar/index.js` | `verify-miniapp-static.mjs` |

</details>

<details>
<summary><code>apps/miniapp/pages/</code> — 35 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/miniapp/pages/ai-records/ai-records.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/ai/ai.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/assistant/assistant.js` | `verify-assistant-voice.ts` |
| `apps/miniapp/pages/assistant/assistant.wxml` | `verify-assistant-voice.ts` |
| `apps/miniapp/pages/career-plan/career-plan.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/documents/documents-helpers.js` | `verify-word-conversion-ui.mjs` |
| `apps/miniapp/pages/documents/documents.js` | `verify-word-conversion-ui.mjs`<br/>`verify-miniapp-static.mjs` |
| `apps/miniapp/pages/fairs/fairs.js` | `verify-empty-state-honesty.mjs` |
| `apps/miniapp/pages/help/help.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/job-fit/job-fit.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/launch/launch.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/me/me.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/membership/membership.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/notifications/notifications.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/order-detail/order-detail.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/orders/orders.js` | `verify-miniapp-static.mjs`<br/>`verify-package-chain.mjs` |
| `apps/miniapp/pages/package-code/package-code.js` | `verify-miniapp-static.mjs`<br/>`verify-package-chain.mjs` |
| `apps/miniapp/pages/package-confirm/package-confirm.js` | `verify-miniapp-static.mjs`<br/>`verify-package-chain.mjs` |
| `apps/miniapp/pages/package-create/package-create.js` | `verify-package-chain.mjs` |
| `apps/miniapp/pages/policies/policies.js` | `verify-empty-state-honesty.mjs`<br/>`verify-recruitment-hosting-default-off.ts` |
| `apps/miniapp/pages/print-pay/print-pay.js` | `verify-miniapp-static.mjs`<br/>`verify-package-chain.mjs`<br/>`verify-miniapp-cloud-print-m2.ts` |
| `apps/miniapp/pages/print-pickup/pickup-state.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/print-pickup/print-pickup.js` | `verify-miniapp-static.mjs`<br/>`verify-package-chain.mjs` |
| `apps/miniapp/pages/print-store/print-store.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/print-upload/print-upload.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/print/print.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/resume-diagnose/resume-diagnose.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/resume-optimize/resume-optimize.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/resume-parse/resume-parse.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/resume-upload/resume-upload.js` | `verify-word-conversion-ui.mjs` |
| `apps/miniapp/pages/resumes/resumes.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/self-explore/append-print.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/self-explore/self-explore.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/settings/settings.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/pages/store-select/store-select.js` | `verify-package-chain.mjs` |

</details>

<details>
<summary><code>apps/miniapp/project.config.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/miniapp/project.config.json` | `verify-miniapp-static.mjs` |

</details>

<details>
<summary><code>apps/miniapp/scripts/</code> — 3 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/miniapp/scripts/privacy-api-inventory.json` | `verify-package-layout.mjs` |
| `apps/miniapp/scripts/tests/page-lifecycle.test.mjs` | `verify-package-chain.mjs` |
| `apps/miniapp/scripts/verify-miniapp-static.mjs` | `verify-miniapp-static.mjs` |

</details>

<details>
<summary><code>apps/miniapp/utils/</code> — 13 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/miniapp/utils/api-legal-consent.js` | `verify-package-chain.mjs` |
| `apps/miniapp/utils/api.js` | `verify-word-conversion-ui.mjs`<br/>`verify-miniapp-static.mjs`<br/>`verify-package-chain.mjs`<br/>`verify-assistant-voice.ts`<br/>`verify-miniapp-cloud-print-m2.ts` |
| `apps/miniapp/utils/auth.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/utils/config.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/utils/normalize.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/utils/order-submission-reconcile.js` | `verify-package-chain.mjs` |
| `apps/miniapp/utils/package-order-idempotency.js` | `verify-package-chain.mjs` |
| `apps/miniapp/utils/package-order.js` | `verify-package-chain.mjs` |
| `apps/miniapp/utils/page-guard.js` | `verify-package-chain.mjs` |
| `apps/miniapp/utils/pickup-qrcode.js` | `verify-miniapp-static.mjs`<br/>`verify-pickup-qrcode.mjs`<br/>`verify-backend-p0-contracts.mjs` |
| `apps/miniapp/utils/print-order-idempotency.js` | `verify-package-chain.mjs` |
| `apps/miniapp/utils/request.js` | `verify-miniapp-static.mjs` |
| `apps/miniapp/utils/storage.js` | `verify-miniapp-static.mjs`<br/>`verify-package-chain.mjs` |

</details>

<details>
<summary><code>apps/partner/index.html/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/partner/index.html` | `verify-compliance-copy.mjs` |

</details>

<details>
<summary><code>apps/partner/src/</code> — 54 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/partner/src/layouts/PartnerLayoutWrapper.tsx` | `verify-console-screen-details.mjs`<br/>`verify-service-desk-jobs-ui.mjs` |
| `apps/partner/src/layouts/partnerNav.ts` | `verify-console-screen-details.mjs`<br/>`verify-partner-stats-contract.mjs` |
| `apps/partner/src/lib/csv.ts` | `verify-console-batch6-copy.mjs`<br/>`verify-partner-stats-contract.mjs`<br/>`verify-partner-terminal-ops-honesty.mjs` |
| `apps/partner/src/lib/printerStatusLabel.ts` | `verify-console-batch6-copy.mjs`<br/>`verify-partner-terminal-ops-honesty.mjs`<br/>`verify-org-device-alert.ts` |
| `apps/partner/src/routes/Page.tsx` | `verify-console-plain-copy.mjs`<br/>`verify-console-screen-details.mjs`<br/>`verify-partner-refresh-safe.mjs` |
| `apps/partner/src/routes/account/index.tsx` | `verify-console-privacy-copy.mjs`<br/>`verify-honest-placeholders.mjs`<br/>`verify-partner-refresh-safe.mjs`<br/>`verify-partner-stats-contract.mjs` |
| `apps/partner/src/routes/companies/CompaniesTable.tsx` | `verify-partner-refresh-safe.mjs` |
| `apps/partner/src/routes/companies/index.tsx` | `verify-partner-refresh-safe.mjs` |
| `apps/partner/src/routes/dashboard/PartnerAiServices.tsx` | `verify-partner-stats-contract.mjs` |
| `apps/partner/src/routes/dashboard/index.tsx` | `verify-partner-refresh-safe.mjs`<br/>`verify-partner-stats-contract.mjs` |
| `apps/partner/src/routes/fairs/index.tsx` | `verify-partner-refresh-safe.mjs`<br/>`verify-jobfair-checkin.ts` |
| `apps/partner/src/routes/index.tsx` | `verify-console-screen-details.mjs`<br/>`frontend.mjs` |
| `apps/partner/src/routes/jobs/JobsTable.tsx` | `verify-service-desk-jobs-ui.mjs` |
| `apps/partner/src/routes/jobs/components/JobQualitySummaryPanel.tsx` | `verify-job-quality-dashboard-ui.mjs` |
| `apps/partner/src/routes/jobs/index.tsx` | `verify-job-quality-dashboard-ui.mjs`<br/>`verify-partner-refresh-safe.mjs`<br/>`verify-service-desk-jobs-ui.mjs` |
| `apps/partner/src/routes/login/LegalDocsModal.tsx` | `verify-legal-doc-version.ts` |
| `apps/partner/src/routes/login/UnregisteredPhoneNotice.tsx` | `verify-partner-phone-verify-guide.mjs` |
| `apps/partner/src/routes/login/index.tsx` | `verify-admin-account-settings-ui.mjs`<br/>`verify-partner-phone-verify-guide.mjs` |
| `apps/partner/src/routes/login/login.css` | `verify-partner-phone-verify-guide.mjs` |
| `apps/partner/src/routes/policy/PolicyEmergencyNote.tsx` | `verify-console-plain-copy.mjs` |
| `apps/partner/src/routes/policy/index.tsx` | `verify-partner-refresh-safe.mjs` |
| `apps/partner/src/routes/profile/ComplianceRestrictions.tsx` | `verify-console-privacy-copy.mjs` |
| `apps/partner/src/routes/profile/index.tsx` | `verify-console-plain-copy.mjs`<br/>`verify-console-privacy-copy.mjs`<br/>`verify-partner-refresh-safe.mjs` |
| `apps/partner/src/routes/screen/PartnerGrid.tsx` | `verify-console-screen-details.mjs`<br/>`verify-console-screen-ui.mjs` |
| `apps/partner/src/routes/screen/PartnerTerminalView.tsx` | `verify-console-batch5-copy.mjs` |
| `apps/partner/src/routes/screen/PartnerUsageHostingOff.tsx` | `verify-console-screen-details.mjs` |
| `apps/partner/src/routes/screen/PartnerUsageView.tsx` | `verify-console-screen-details.mjs`<br/>`verify-console-screen-ui.mjs` |
| `apps/partner/src/routes/screen/PartnerVisitStat.tsx` | `verify-console-screen-details.mjs` |
| `apps/partner/src/routes/screen/index.tsx` | `verify-console-screen-ui.mjs` |
| `apps/partner/src/routes/screen/metricLabels.ts` | `verify-console-screen-ui.mjs` |
| `apps/partner/src/routes/screen/screenMeta.ts` | `verify-console-screen-ui.mjs` |
| `apps/partner/src/routes/screen/screenTabs.ts` | `verify-console-screen-details.mjs` |
| `apps/partner/src/routes/screen/screenView.tsx` | `verify-console-screen-ui.mjs` |
| `apps/partner/src/routes/smart-campus/index.tsx` | `verify-console-plain-copy.mjs`<br/>`verify-partner-refresh-safe.mjs` |
| `apps/partner/src/routes/sources/ExcelImportModal.tsx` | `verify-excel-template-download-ui.mjs`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-job-headcount.ts`<br/>`verify-partner-excel-import.ts` |
| `apps/partner/src/routes/sources/RotateCredentialDrawer.tsx` | `verify-backend-p0-contracts.mjs` |
| `apps/partner/src/routes/sources/index.tsx` | `verify-partner-refresh-safe.mjs`<br/>`verify-no-raw-error-render.mjs`<br/>`verify-backend-p0-contracts.mjs` |
| `apps/partner/src/routes/sources/omitWebhookSecretOnce.ts` | `verify-backend-p0-contracts.mjs` |
| `apps/partner/src/routes/stats/index.tsx` | `verify-partner-refresh-safe.mjs`<br/>`verify-partner-stats-contract.mjs` |
| `apps/partner/src/routes/sync-logs/index.tsx` | `verify-partner-refresh-safe.mjs` |
| `apps/partner/src/routes/terminals/TerminalOpsCards.tsx` | `verify-honest-placeholders.mjs`<br/>`verify-partner-stats-contract.mjs`<br/>`verify-partner-terminal-ops-honesty.mjs` |
| `apps/partner/src/routes/terminals/TerminalOpsDrawer.tsx` | `verify-console-batch6-copy.mjs`<br/>`verify-partner-stats-contract.mjs`<br/>`verify-partner-terminal-ops-honesty.mjs` |
| `apps/partner/src/routes/terminals/index.tsx` | `verify-console-plain-copy.mjs`<br/>`verify-honest-placeholders.mjs`<br/>`verify-partner-refresh-safe.mjs`<br/>`verify-partner-stats-contract.mjs`<br/>`verify-partner-terminal-ops-honesty.mjs` |
| `apps/partner/src/routes/terminals/terminalOpsFormat.ts` | `verify-console-batch6-copy.mjs`<br/>`verify-partner-stats-contract.mjs`<br/>`verify-partner-terminal-ops-honesty.mjs`<br/>`verify-datetime-honesty.mjs` |
| `apps/partner/src/services/api/client.ts` | `verify-partner-relative-api-url.mjs`<br/>`verify-deploy-gates-in-sync.mjs` |
| `apps/partner/src/services/api/consoleScreen.ts` | `verify-console-screen-ui.mjs` |
| `apps/partner/src/services/api/partnerCompanies.ts` | `verify-companies.ts` |
| `apps/partner/src/services/api/partnerContent.ts` | `verify-excel-template-download-ui.mjs` |
| `apps/partner/src/services/api/partnerHttpAdapter.ts` | `verify-excel-template-download-ui.mjs`<br/>`verify-job-quality-dashboard-ui.mjs`<br/>`verify-partner-relative-api-url.mjs` |
| `apps/partner/src/services/api/partnerMockAdapter.ts` | `verify-excel-template-download-ui.mjs`<br/>`verify-job-quality-dashboard-ui.mjs`<br/>`verify-partner-stats-contract.mjs` |
| `apps/partner/src/services/api/stats.ts` | `verify-partner-stats-contract.mjs` |
| `apps/partner/src/services/api/terminalOps.ts` | `verify-honest-placeholders.mjs`<br/>`verify-partner-stats-contract.mjs` |
| `apps/partner/src/services/api/types.ts` | `verify-job-quality-dashboard-ui.mjs`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-jobfair-checkin.ts` |
| `apps/partner/src/services/auth/index.ts` | `verify-admin-account-settings-ui.mjs`<br/>`verify-partner-phone-verify-guide.mjs` |

</details>

<details>
<summary><code>apps/terminal-agent/config/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/terminal-agent/config/agent-config.example.json` | `verify-print-queue-residue.ts`<br/>`verify-printer-config.mjs` |

</details>

<details>
<summary><code>apps/terminal-agent/installer/</code> — 3 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/terminal-agent/installer/provision/boot-spool-guard-task.ps1` | `verify-boot-spool-guard-windows.ts` |
| `apps/terminal-agent/installer/provision/boot-spool-guard.ps1` | `verify-boot-spool-guard-windows.ts` |
| `apps/terminal-agent/installer/provision/daily-reboot.ps1` | `verify-boot-spool-guard-windows.ts` |

</details>

<details>
<summary><code>apps/terminal-agent/package.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/terminal-agent/package.json` | `verify-scan-wia-deskew.ts` |

</details>

<details>
<summary><code>apps/terminal-agent/scripts/</code> — 24 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/terminal-agent/scripts/agent-crash-privacy.helper.ts` | `verify-task-reliability.ts` |
| `apps/terminal-agent/scripts/collect-field-evidence.ps1` | `verify-boot-spool-guard.mjs` |
| `apps/terminal-agent/scripts/diagnose-production-agent.ps1` | `verify-agent-unauthorized.mjs` |
| `apps/terminal-agent/scripts/install-production-agent.ps1` | `verify-agent-unauthorized.mjs`<br/>`verify-boot-spool-guard.mjs`<br/>`verify-print-completion-evidence.ts`<br/>`verify-terminal-bind-code.ts` |
| `apps/terminal-agent/scripts/scan-lease-barrier.helper.ts` | `verify-scan-watcher.ts` |
| `apps/terminal-agent/scripts/verify-copy-cleanup-write.helper.ts` | `verify-copy-device.ts` |
| `apps/terminal-agent/scripts/verify-copy-device-edges.helper.ts` | `verify-copy-device.ts` |
| `apps/terminal-agent/scripts/verify-copy-device-network.helper.ts` | `verify-copy-device-edges.helper.ts` |
| `apps/terminal-agent/scripts/verify-copy-device.helper.ts` | `verify-copy-cleanup-write.helper.ts`<br/>`verify-copy-device-edges.helper.ts`<br/>`verify-copy-device-network.helper.ts`<br/>`verify-copy-device.ts`<br/>`verify-copy-isolation.helper.ts`<br/>`verify-copy-print-recovery.helper.ts`<br/>`verify-copy-print.helper.ts`<br/>`verify-copy-revocations.helper.ts`<br/>`verify-scan-device-isolation.helper.ts` |
| `apps/terminal-agent/scripts/verify-copy-isolation.helper.ts` | `verify-copy-device.ts` |
| `apps/terminal-agent/scripts/verify-copy-print-recovery.helper.ts` | `verify-copy-print.helper.ts` |
| `apps/terminal-agent/scripts/verify-copy-print.helper.ts` | `verify-copy-cleanup-write.helper.ts`<br/>`verify-copy-device.ts`<br/>`verify-copy-isolation.helper.ts`<br/>`verify-copy-print-recovery.helper.ts` |
| `apps/terminal-agent/scripts/verify-copy-revocations.helper.ts` | `verify-copy-device.ts` |
| `apps/terminal-agent/scripts/verify-print-completion-evidence.ts` | `verify-print-monitor-truth.ts`<br/>`verify-print-queue-residue-windows.ts` |
| `apps/terminal-agent/scripts/verify-scan-device-engine-r2.helper.ts` | `verify-scan-device-engine.ts` |
| `apps/terminal-agent/scripts/verify-scan-device-engine.helper.ts` | `verify-scan-device-engine-r2.helper.ts`<br/>`verify-scan-device-engine.ts` |
| `apps/terminal-agent/scripts/verify-scan-device-isolation.helper.ts` | `verify-scan-device-runner.ts` |
| `apps/terminal-agent/scripts/verify-scan-device-runner-r2.ts` | `verify-scan-device-runner.ts` |
| `apps/terminal-agent/scripts/verify-scan-device-runner-r3.ts` | `verify-scan-device-runner.ts` |
| `apps/terminal-agent/scripts/verify-scan-device-runner-r4.ts` | `verify-scan-device-runner.ts` |
| `apps/terminal-agent/scripts/verify-scan-device-runner-r6.ts` | `verify-scan-device-runner.ts` |
| `apps/terminal-agent/scripts/verify-scan-device-runner.helper.ts` | `verify-copy-device-edges.helper.ts`<br/>`verify-copy-device.helper.ts`<br/>`verify-copy-isolation.helper.ts`<br/>`verify-copy-revocations.helper.ts`<br/>`verify-scan-device-isolation.helper.ts`<br/>`verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner-r4.ts`<br/>`verify-scan-device-runner-r6.ts`<br/>`verify-scan-device-runner.ts` |
| `apps/terminal-agent/scripts/verify-scan-wia-deskew.ts` | `verify-scan-deskew.ts` |
| `apps/terminal-agent/scripts/verify-windows-service-recovery.mjs` | `verify-agent-unauthorized.mjs` |

</details>

<details>
<summary><code>apps/terminal-agent/src/</code> — 71 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `apps/terminal-agent/src/agent/api-client.ts` | `verify-agent-unauthorized.mjs`<br/>`verify-direct-http-agents.ts` |
| `apps/terminal-agent/src/agent/auth-state.ts` | `verify-agent-unauthorized.mjs`<br/>`verify-copy-device-network.helper.ts`<br/>`verify-print-retry-attempt.ts`<br/>`verify-printer-queue-diagnostics.ts`<br/>`verify-scan-deletion-audit.ts`<br/>`verify-scan-device-engine.helper.ts`<br/>`verify-scan-device-runner.ts`<br/>`verify-task-reliability.ts` |
| `apps/terminal-agent/src/agent/boot-print-queue-order.ts` | `verify-print-queue-residue.ts` |
| `apps/terminal-agent/src/agent/claim-rate-limit.ts` | `verify-task-reliability.ts` |
| `apps/terminal-agent/src/agent/config-manager.ts` | `verify-agent-config-resilience.mjs`<br/>`verify-agent-unauthorized.mjs`<br/>`verify-copy-device.ts`<br/>`verify-print-queue-residue.ts`<br/>`verify-printer-config.mjs`<br/>`verify-scan-deskew.ts` |
| `apps/terminal-agent/src/agent/copy-device/copy-backend.ts` | `verify-copy-device-network.helper.ts`<br/>`verify-copy-print-recovery.helper.ts` |
| `apps/terminal-agent/src/agent/copy-device/copy-print-ledger.ts` | `verify-copy-print.helper.ts`<br/>`verify-copy-revocations.helper.ts` |
| `apps/terminal-agent/src/agent/copy-device/copy-revocations.ts` | `verify-copy-revocations.helper.ts` |
| `apps/terminal-agent/src/agent/copy-device/copy-runtime.ts` | `verify-copy-device-edges.helper.ts`<br/>`verify-copy-device.helper.ts`<br/>`verify-copy-print-recovery.helper.ts` |
| `apps/terminal-agent/src/agent/copy-device/copy-storage.ts` | `verify-copy-device.helper.ts`<br/>`verify-copy-print-recovery.helper.ts`<br/>`verify-copy-print.helper.ts`<br/>`verify-copy-revocations.helper.ts` |
| `apps/terminal-agent/src/agent/copy-device/copy-types.ts` | `verify-copy-device.helper.ts`<br/>`verify-copy-device.ts`<br/>`verify-copy-print.helper.ts` |
| `apps/terminal-agent/src/agent/db.ts` | `verify-copy-device-network.helper.ts`<br/>`verify-print-retry-attempt.ts`<br/>`verify-print-scan-agent.mjs`<br/>`verify-scan-deletion-audit.ts`<br/>`verify-scan-device-engine.ts`<br/>`verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner-r4.ts`<br/>`verify-scan-device-runner-r6.ts`<br/>`verify-scan-device-runner.helper.ts`<br/>`verify-scan-device-runner.ts`<br/>`verify-task-reliability.ts` |
| `apps/terminal-agent/src/agent/dead-letter-operator.ts` | `verify-task-reliability.ts` |
| `apps/terminal-agent/src/agent/device-lock.ts` | `verify-copy-device-network.helper.ts`<br/>`verify-copy-device.helper.ts`<br/>`verify-scan-device-engine.ts`<br/>`verify-scan-device-runner.helper.ts`<br/>`verify-scan-device-runner.ts` |
| `apps/terminal-agent/src/agent/heartbeat.ts` | `verify-agent-unauthorized.mjs`<br/>`verify-local-qr-proxy.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-queue-residue.ts`<br/>`verify-print-scan-agent.mjs`<br/>`verify-printer-queue-diagnostics.ts`<br/>`verify-scan-device-runner.ts`<br/>`verify-scan-input-lockout-telemetry.ts` |
| `apps/terminal-agent/src/agent/instance-lock.ts` | `verify-print-scan-agent.mjs`<br/>`verify-singleton-process.mjs` |
| `apps/terminal-agent/src/agent/legacy-residue-cleanup.ts` | `verify-task-reliability.ts` |
| `apps/terminal-agent/src/agent/network-diagnostics.ts` | `verify-network-diagnostics.ts`<br/>`verify-print-queue-residue.ts` |
| `apps/terminal-agent/src/agent/offline-queue.ts` | `verify-agent-unauthorized.mjs`<br/>`verify-print-retry-attempt.ts`<br/>`verify-task-reliability.ts` |
| `apps/terminal-agent/src/agent/print-correlation.ts` | `verify-print-retry-attempt.ts` |
| `apps/terminal-agent/src/agent/print-dispatch-gate.ts` | `verify-copy-cleanup-write.helper.ts`<br/>`verify-copy-device-network.helper.ts`<br/>`verify-copy-isolation.helper.ts`<br/>`verify-copy-print.helper.ts`<br/>`verify-print-queue-residue-windows.ts`<br/>`verify-print-queue-residue.ts`<br/>`verify-scan-device-runner.helper.ts` |
| `apps/terminal-agent/src/agent/print-job-monitor.ts` | `verify-task-reliability.ts` |
| `apps/terminal-agent/src/agent/print-monitor-timeout.ts` | `verify-print-truth-hardening.ts` |
| `apps/terminal-agent/src/agent/print-queue-hold.ts` | `verify-print-queue-residue-windows.ts`<br/>`verify-print-queue-residue.ts` |
| `apps/terminal-agent/src/agent/print-service-log.ts` | `verify-print-completion-evidence.ts` |
| `apps/terminal-agent/src/agent/print-task-temp-cleanup.ts` | `verify-print-scan-agent.mjs` |
| `apps/terminal-agent/src/agent/printer-queue-diagnostics.ts` | `verify-printer-queue-diagnostics.ts` |
| `apps/terminal-agent/src/agent/printer-status-map.ts` | `verify-print-monitor-truth.ts` |
| `apps/terminal-agent/src/agent/profile-guard.ts` | `verify-agent-profile-guard.mjs` |
| `apps/terminal-agent/src/agent/release-observation.ts` | `verify-release-observation-boundary.mjs` |
| `apps/terminal-agent/src/agent/scan-candidate-barrier.ts` | `verify-scan-input-lockout-telemetry.ts`<br/>`verify-scan-watcher.ts` |
| `apps/terminal-agent/src/agent/scan-deletion-audit-reporter.ts` | `verify-scan-deletion-audit.ts`<br/>`verify-scan-device-runner.ts` |
| `apps/terminal-agent/src/agent/scan-delivery.ts` | `verify-scan-device-engine.ts`<br/>`verify-scan-device-runner-r4.ts` |
| `apps/terminal-agent/src/agent/scan-deskew/runner.ts` | `verify-scan-deskew.ts` |
| `apps/terminal-agent/src/agent/scan-deskew/script.ts` | `verify-scan-deskew.ts` |
| `apps/terminal-agent/src/agent/scan-deskew/thresholds-source.ts` | `verify-scan-deskew.ts` |
| `apps/terminal-agent/src/agent/scan-deskew/wia-integration.ts` | `verify-scan-wia-deskew-windows.ts`<br/>`verify-scan-wia-deskew.ts` |
| `apps/terminal-agent/src/agent/scan-deskew/wia-page-source.ts` | `verify-scan-wia-deskew.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-device-backend.ts` | `verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner-r4.ts`<br/>`verify-scan-device-runner-r6.ts`<br/>`verify-scan-device-runner.helper.ts`<br/>`verify-scan-device-runner.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-device-deliver.ts` | `verify-scan-device-runner-r4.ts`<br/>`verify-scan-device-runner-r6.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-device-health.ts` | `verify-copy-isolation.helper.ts`<br/>`verify-copy-revocations.helper.ts`<br/>`verify-scan-device-isolation.helper.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-device-housekeeping.ts` | `verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner-r4.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-device-round.ts` | `verify-scan-device-runner-r6.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-device-runner.ts` | `verify-scan-device-isolation.helper.ts`<br/>`verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner-r4.ts`<br/>`verify-scan-device-runner-r6.ts`<br/>`verify-scan-device-runner.helper.ts`<br/>`verify-scan-device-runner.ts`<br/>`verify-scan-wia-deskew.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-device-sync.ts` | `verify-scan-device-runner-r2.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-device-types.ts` | `verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner-r4.ts`<br/>`verify-scan-device-runner-r6.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-pdf-compose.ts` | `verify-scan-device-engine.ts`<br/>`verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner.ts` |
| `apps/terminal-agent/src/agent/scan-device/scan-temp-dir.ts` | `verify-scan-device-engine.helper.ts`<br/>`verify-scan-device-engine.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner.ts`<br/>`verify-copy-c1a.ts` |
| `apps/terminal-agent/src/agent/scan-device/wia-probe.ts` | `verify-scan-device-engine.helper.ts`<br/>`verify-scan-device-runner.helper.ts` |
| `apps/terminal-agent/src/agent/scan-device/wia-runner.ts` | `verify-copy-device.helper.ts`<br/>`verify-scan-device-engine-r2.helper.ts`<br/>`verify-scan-device-engine.helper.ts`<br/>`verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner.helper.ts`<br/>`verify-scan-wia-deskew.ts` |
| `apps/terminal-agent/src/agent/scan-device/wia-script.ts` | `verify-scan-device-engine-r2.helper.ts`<br/>`verify-scan-device-engine.helper.ts`<br/>`verify-scan-device-engine.ts`<br/>`verify-scan-device-runner-r3.ts`<br/>`verify-scan-device-runner.helper.ts`<br/>`verify-scan-wia-deskew-windows.ts`<br/>`verify-scan-wia-deskew.ts` |
| `apps/terminal-agent/src/agent/scan-input/verified-folder.ts` | `verify-scan-input-health.ts` |
| `apps/terminal-agent/src/agent/scan-input/windows-secure-reader.ts` | `verify-scan-input-health.ts` |
| `apps/terminal-agent/src/agent/scan-watcher.ts` | `verify-agent-unauthorized.mjs`<br/>`verify-print-truth-hardening.ts`<br/>`verify-scan-deletion-audit.ts`<br/>`verify-scan-device-engine.ts`<br/>`verify-scan-watcher.ts` |
| `apps/terminal-agent/src/agent/startup-diagnostics.ts` | `verify-agent-config-resilience.mjs` |
| `apps/terminal-agent/src/agent/task-runner-control.ts` | `verify-print-queue-residue.ts`<br/>`verify-task-runner-wake.ts` |
| `apps/terminal-agent/src/agent/task-runner.ts` | `verify-agent-unauthorized.mjs`<br/>`verify-copy-device-network.helper.ts`<br/>`verify-print-monitor-truth.ts`<br/>`verify-print-queue-residue.ts`<br/>`verify-print-retry-attempt.ts`<br/>`verify-print-scan-agent.mjs`<br/>`verify-print-truth-hardening.ts`<br/>`verify-printer-config.mjs`<br/>`verify-scan-device-runner.helper.ts`<br/>`verify-task-reliability.ts` |
| `apps/terminal-agent/src/agent/types.ts` | `verify-local-print-wake.ts`<br/>`verify-local-qr-proxy.ts`<br/>`verify-print-retry-attempt.ts`<br/>`verify-print-scan-agent.mjs`<br/>`verify-printer-queue-diagnostics.ts`<br/>`verify-scan-deletion-audit.ts`<br/>`verify-scan-device-runner.helper.ts`<br/>`verify-scan-input-health.ts`<br/>`verify-scan-input-lockout-telemetry.ts`<br/>`verify-scan-watcher.ts`<br/>`verify-task-reliability.ts`<br/>`verify-usb-import-agent.ts` |
| `apps/terminal-agent/src/agent/wmi.ts` | `verify-copy-print.helper.ts`<br/>`verify-print-monitor-truth.ts`<br/>`verify-print-queue-residue-windows.ts`<br/>`verify-print-queue-residue.ts`<br/>`verify-print-retry-attempt.ts`<br/>`verify-printer-queue-diagnostics.ts` |
| `apps/terminal-agent/src/agent/wql-literal.ts` | `verify-print-monitor-truth.ts`<br/>`verify-print-queue-residue.ts`<br/>`verify-printer-queue-diagnostics.ts` |
| `apps/terminal-agent/src/config.ts` | `verify-printer-config.mjs` |
| `apps/terminal-agent/src/index.ts` | `verify-agent-config-resilience.mjs`<br/>`verify-agent-profile-guard.mjs`<br/>`verify-agent-unauthorized.mjs`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-queue-residue.ts`<br/>`verify-print-scan-agent.mjs`<br/>`verify-printer-config.mjs`<br/>`verify-scan-deskew.ts`<br/>`verify-scan-device-runner.ts`<br/>`verify-task-reliability.ts` |
| `apps/terminal-agent/src/local-api/origin-guard.ts` | `verify-local-qr-proxy.ts` |
| `apps/terminal-agent/src/local-api/qr-login-server.ts` | `verify-copy-device.ts`<br/>`verify-copy-print-recovery.helper.ts`<br/>`verify-copy-revocations.helper.ts`<br/>`verify-local-print-wake.ts`<br/>`verify-local-qr-proxy.ts`<br/>`verify-scan-device-runner-r2.ts`<br/>`verify-scan-device-runner.ts`<br/>`verify-usb-import-agent.ts` |
| `apps/terminal-agent/src/printer/image-to-pdf.ts` | `verify-image-scale-truth.ts`<br/>`verify-print-monitor-truth.ts`<br/>`verify-scan-device-engine.ts` |
| `apps/terminal-agent/src/printer/print-with-pdf-to-printer.ts` | `verify-copy-print-recovery.helper.ts`<br/>`verify-copy-print.helper.ts`<br/>`verify-print-monitor-truth.ts` |
| `apps/terminal-agent/src/printer/print.ts` | `verify-copy-print.helper.ts`<br/>`verify-image-scale-truth.ts`<br/>`verify-printer-config.mjs` |
| `apps/terminal-agent/src/printer/types.ts` | `verify-print-retry-attempt.ts` |
| `apps/terminal-agent/src/runtime-version.ts` | `verify-local-qr-proxy.ts` |
| `apps/terminal-agent/src/usb/usb-capability.ts` | `verify-usb-import-agent.ts` |
| `apps/terminal-agent/src/usb/usb-files.ts` | `verify-usb-import-agent.ts` |

</details>

<details>
<summary><code>docs/acceptance/contract-review-preprod-acceptance-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/contract-review-preprod-acceptance-runbook.md` | `verify-contract-review-preprod-readiness.ts` |

</details>

<details>
<summary><code>docs/acceptance/job-customer-sample-import-readiness.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/job-customer-sample-import-readiness.md` | `verify-job-customer-sample-readiness.ts` |

</details>

<details>
<summary><code>docs/acceptance/job-info-ai-preprod-execution-record.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/job-info-ai-preprod-execution-record.md` | `verify-job-info-ai-real-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/job-info-ai-real-acceptance.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/job-info-ai-real-acceptance.md` | `verify-job-customer-sample-readiness.ts`<br/>`verify-job-info-ai-real-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/kiosk-8177-5299-fusion-visual-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/kiosk-8177-5299-fusion-visual-runbook.md` | `verify-visual-evidence-manifest.mjs` |

</details>

<details>
<summary><code>docs/acceptance/member-print-orders-login-smoke.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/member-print-orders-login-smoke.md` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-profile-print-orders-login-smoke.mjs` |

</details>

<details>
<summary><code>docs/acceptance/print-scan-field-execution-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/print-scan-field-execution-runbook.md` | `verify-print-scan-agent.mjs`<br/>`verify-print-scan-first-release.ts` |

</details>

<details>
<summary><code>docs/acceptance/print-scan-first-release-acceptance-package.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/print-scan-first-release-acceptance-package.md` | `verify-print-scan-first-release.ts` |

</details>

<details>
<summary><code>docs/acceptance/profile-commercial-preprod-redeploy-and-acceptance.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/profile-commercial-preprod-redeploy-and-acceptance.md` | `verify-profile-commercial-first-batch-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/toolbox-ai-skill-real-acceptance.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/toolbox-ai-skill-real-acceptance.md` | `verify-toolbox-ai-skill-real-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/toolbox-ai-skill-real-execution-record.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/toolbox-ai-skill-real-execution-record.md` | `verify-toolbox-ai-skill-real-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/toolbox-micro-app-governance-acceptance.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/toolbox-micro-app-governance-acceptance.md` | `verify-toolbox-governance-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/toolbox-micro-app-governance-execution-record.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/toolbox-micro-app-governance-execution-record.md` | `verify-toolbox-governance-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/toolbox-preprod-acceptance-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/toolbox-preprod-acceptance-runbook.md` | `verify-toolbox-preprod-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-center-wave0-acceptance.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-center-wave0-acceptance.md` | `verify-profile-commercial-first-batch.mjs` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-commercial-closure-audit.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-commercial-closure-audit.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-gate2-approval-package.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-gate2-approval-package.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-gate2-local-artifact-check.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-gate2-local-artifact-check.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-gate2-readiness-recheck.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-gate2-readiness-recheck.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-gate2-runtime-build-check.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-gate2-runtime-build-check.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-gate3-gate4-evidence-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-gate3-gate4-evidence-runbook.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-preprod-cos-switch-approval.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-preprod-cos-switch-approval.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-preprod-execution-record.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-preprod-execution-record.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/acceptance/user-file-assets-trial-acceptance.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/acceptance/user-file-assets-trial-acceptance.md` | `verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/api/cos-object-storage.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/api/cos-object-storage.md` | `verify-cos-lifecycle-policy.ts` |

</details>

<details>
<summary><code>docs/compliance/compliance-boundary.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/compliance/compliance-boundary.md` | `verify-kiosk-ai-label-copy.mjs`<br/>`verify-compliance-copy.mjs`<br/>`verify-member-data-retention.ts` |

</details>

<details>
<summary><code>docs/compliance/contract-review-release-gate.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/compliance/contract-review-release-gate.md` | `verify-contract-review-gate0.ts`<br/>`verify-contract-review-preprod-readiness.ts` |

</details>

<details>
<summary><code>docs/compliance/file-retention-and-cos-lifecycle.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/compliance/file-retention-and-cos-lifecycle.md` | `verify-cos-lifecycle-policy.ts` |

</details>

<details>
<summary><code>docs/compliance/launch-review-submissions.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/compliance/launch-review-submissions.md` | `verify-legal-retention-copy.mjs` |

</details>

<details>
<summary><code>docs/compliance/member-personal-data-retention.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/compliance/member-personal-data-retention.md` | `verify-ai-usage-retention.ts`<br/>`verify-ai-user-text-retention.ts`<br/>`verify-member-data-retention.ts` |

</details>

<details>
<summary><code>docs/design/kiosk-proto-2026-07/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/design/kiosk-proto-2026-07/73-assistant-call.html` | `verify-visual-evidence-manifest.mjs` |

</details>

<details>
<summary><code>docs/design/kiosk-proto-2026-07-migration-matrix.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/design/kiosk-proto-2026-07-migration-matrix.md` | `verify-fusion-baseline.mjs`<br/>`verify-visual-evidence-manifest.mjs` |

</details>

<details>
<summary><code>docs/design/kiosk-redesign-2026-08/</code> — 3 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/design/kiosk-redesign-2026-08/28-jobfair-enhanced.html` | `verify-fair-workbench-qx.mjs` |
| `docs/design/kiosk-redesign-2026-08/assets/bg-hero.jpg` | `verify-repository-integrity.mjs` |
| `docs/design/kiosk-redesign-2026-08/assets/bg-standby.jpg` | `verify-repository-integrity.mjs` |

</details>

<details>
<summary><code>docs/design/kiosk-redesign-2026-08-v2/</code> — 3 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/design/kiosk-redesign-2026-08-v2/01-home.html` | `verify-kiosk-end-use.mjs` |
| `docs/design/kiosk-redesign-2026-08-v2/10-print-hub.html` | `verify-p39-print-hub-fidelity.mjs` |
| `docs/design/kiosk-redesign-2026-08-v2/16-service-hubs.html` | `extract-service-hub-specs.mjs`<br/>`verify-service-entry-readiness.mjs` |

</details>

<details>
<summary><code>docs/device/f1-d2-same-host-dual-port-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/device/f1-d2-same-host-dual-port-runbook.md` | `verify-contract.mjs` |

</details>

<details>
<summary><code>docs/device/onsite-failure-recovery-runsheet-2026-09.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/device/onsite-failure-recovery-runsheet-2026-09.md` | `verify-print-scan-agent.mjs` |

</details>

<details>
<summary><code>docs/device/postgres-load-hardening-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/device/postgres-load-hardening-runbook.md` | `verify-db-load-indexes.ts` |

</details>

<details>
<summary><code>docs/device/postgres-operations.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/device/postgres-operations.md` | `verify-backup-ops.mjs` |

</details>

<details>
<summary><code>docs/device/print-scan-first-release-acceptance.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/device/print-scan-first-release-acceptance.md` | `verify-print-scan-first-release.ts` |

</details>

<details>
<summary><code>docs/device/production-deployment-and-windows-host-checklist.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/device/production-deployment-and-windows-host-checklist.md` | `verify-cos-lifecycle-policy.ts`<br/>`verify-file-assets-trial-acceptance.ts` |

</details>

<details>
<summary><code>docs/device/production-deployment-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/device/production-deployment-runbook.md` | `verify-cos-lifecycle-policy.ts` |

</details>

<details>
<summary><code>docs/device/windows-host-acceptance-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/device/windows-host-acceptance-runbook.md` | `verify-print-scan-agent.mjs` |

</details>

<details>
<summary><code>docs/graph/graph.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/graph/graph.json` | `verify-repository-integrity.mjs` |

</details>

<details>
<summary><code>docs/operations/price-config-production.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/operations/price-config-production.md` | `verify-print-rollout-config.ts` |

</details>

<details>
<summary><code>docs/operations/recruitment-wave2-readonly-planning-runbook.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/operations/recruitment-wave2-readonly-planning-runbook.md` | `verify-recruitment-wave2-full-inventory.ts` |

</details>

<details>
<summary><code>docs/product/feature-scope.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/product/feature-scope.md` | `verify-fusion-baseline.mjs` |

</details>

<details>
<summary><code>docs/product/role-boundary.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/product/role-boundary.md` | `verify-member-data-retention.ts` |

</details>

<details>
<summary><code>docs/product/toolbox-micro-app-platform.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/product/toolbox-micro-app-platform.md` | `verify-toolbox-ai-skill-intents.ts`<br/>`verify-toolbox-ai-skill-real-acceptance.ts`<br/>`verify-toolbox-governance-acceptance.ts`<br/>`verify-toolbox-micro-app-platform.ts`<br/>`verify-toolbox-review-workflow.ts` |

</details>

<details>
<summary><code>docs/product/user-center-commercial-closure-plan-2026-07.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/product/user-center-commercial-closure-plan-2026-07.md` | `verify-profile-commercial-first-batch.mjs` |

</details>

<details>
<summary><code>docs/product/user-data-flow-matrix.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/product/user-data-flow-matrix.md` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-member-data-retention.ts` |

</details>

<details>
<summary><code>docs/progress/current-progress.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/progress/current-progress.md` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-repository-integrity.mjs`<br/>`verify-ai-usage-retention.ts`<br/>`verify-contract-review-preprod-readiness.ts`<br/>`verify-file-assets-trial-acceptance.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-job-info-ai-real-acceptance.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-profile-commercial-first-batch-acceptance.ts`<br/>`verify-support-contact.ts`<br/>`verify-toolbox-ai-skill-intents.ts`<br/>`verify-toolbox-ai-skill-real-acceptance.ts`<br/>`verify-toolbox-governance-acceptance.ts`<br/>`verify-toolbox-preprod-acceptance.ts` |

</details>

<details>
<summary><code>docs/progress/next-tasks.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/progress/next-tasks.md` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-inkpaper-home.mjs`<br/>`verify-contract-review-preprod-readiness.ts`<br/>`verify-file-assets-trial-acceptance.ts`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-job-info-ai-real-acceptance.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-profile-commercial-first-batch-acceptance.ts`<br/>`verify-toolbox-ai-skill-intents.ts`<br/>`verify-toolbox-ai-skill-real-acceptance.ts`<br/>`verify-toolbox-governance-acceptance.ts`<br/>`verify-toolbox-preprod-acceptance.ts` |

</details>

<details>
<summary><code>docs/progress/today-claude.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/progress/today-claude.md` | `verify-profile-commercial-first-batch.mjs` |

</details>

<details>
<summary><code>docs/reviews/2026-09-26-ai-label-copy-prompt-audit.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/reviews/2026-09-26-ai-label-copy-prompt-audit.md` | `verify-kiosk-ai-label-copy.mjs` |

</details>

<details>
<summary><code>docs/reviews/ai-resume-assets-closure-planning.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/reviews/ai-resume-assets-closure-planning.md` | `verify-member-data-retention.ts` |

</details>

<details>
<summary><code>docs/reviews/user-center-commercial-closure-audit-2026-07-16.md/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/reviews/user-center-commercial-closure-audit-2026-07-16.md` | `verify-profile-commercial-first-batch.mjs` |

</details>

<details>
<summary><code>docs/superpowers/plans/</code> — 11 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/superpowers/plans/2026-06-22-file-assets-preprod-execution.md` | `verify-file-assets-trial-acceptance.ts` |
| `docs/superpowers/plans/2026-06-22-file-assets-preprod-gate2-refresh.md` | `verify-file-assets-trial-acceptance.ts` |
| `docs/superpowers/plans/2026-06-22-file-assets-preprod-integration.md` | `verify-file-assets-trial-acceptance.ts` |
| `docs/superpowers/plans/2026-07-01-toolbox-micro-app-platform.md` | `verify-toolbox-micro-app-platform.ts` |
| `docs/superpowers/plans/2026-07-04-print-status-tracking-ui.md` | `verify-profile-inkpaper-home.mjs` |
| `docs/superpowers/plans/2026-07-12-sign-stamp-implementation.md` | `verify-profile-commercial-first-batch.mjs` |
| `docs/superpowers/plans/2026-07-16-user-center-wave0-truth-baseline.md` | `verify-profile-commercial-first-batch.mjs` |
| `docs/superpowers/plans/2026-07-16-user-center-wave0-wave1-program.md` | `verify-profile-commercial-first-batch.mjs` |
| `docs/superpowers/plans/2026-07-16-user-center-wave1-account-security.md` | `verify-profile-commercial-first-batch.mjs` |
| `docs/superpowers/plans/2026-07-16-user-center-wave1-data-rights.md` | `verify-profile-commercial-first-batch.mjs` |
| `docs/superpowers/plans/2026-07-16-user-center-wave1-ops-ui.md` | `verify-profile-commercial-first-batch.mjs` |

</details>

<details>
<summary><code>docs/superpowers/specs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `docs/superpowers/specs/2026-07-12-sign-stamp-design.md` | `verify-profile-commercial-first-batch.mjs` |

</details>

<details>
<summary><code>package.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `package.json` | `verify-miniapp-static.mjs`<br/>`verify-dependency-security.mjs` |

</details>

<details>
<summary><code>packages/refresh/src/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `packages/refresh/src/index.ts` | `verify-refresh-safe.mjs` |

</details>

<details>
<summary><code>packages/shared/src/</code> — 43 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `packages/shared/src/aiDisplayLabels.ts` | `verify-admin-ai-usage-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-ai-cost-ui-coverage.ts` |
| `packages/shared/src/formatDateTime.ts` | `verify-console-batch6-copy.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-partner-terminal-ops-honesty.mjs`<br/>`verify-datetime-honesty.mjs` |
| `packages/shared/src/formatNumber.ts` | `verify-admin-ai-usage-ui.mjs`<br/>`verify-admin-parked-recruitment-ui.mjs`<br/>`verify-console-plain-copy.mjs`<br/>`verify-datetime-honesty.mjs` |
| `packages/shared/src/index.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-campus-recruitment-stats.ts`<br/>`verify-companies.ts`<br/>`verify-contract-review-contract.ts`<br/>`verify-job-ai.ts`<br/>`verify-job-materials.ts`<br/>`verify-job-requirement-stats.ts`<br/>`verify-toolbox-micro-app-platform.ts` |
| `packages/shared/src/pickupCode.ts` | `verify-backend-p0-contracts.mjs` |
| `packages/shared/src/types/admin.ts` | `verify-console-plain-copy.mjs` |
| `packages/shared/src/types/adminUsers.ts` | `verify-admin-users-ui.mjs`<br/>`verify-admin-users.ts` |
| `packages/shared/src/types/ai.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-down-fallbacks.mjs`<br/>`verify-job-ai-history-privacy-ui.mjs`<br/>`verify-job-fit-m1-5-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-contract-mirror.mjs`<br/>`verify-job-ai.ts`<br/>`verify-resume-diagnosis-context.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-voice-generate.ts`<br/>`verify-toolbox-ai-skill-intents.ts` |
| `packages/shared/src/types/assistant-chat-request.ts` | `verify-toolbox-ai-skill-intents.ts` |
| `packages/shared/src/types/audit.ts` | `verify-change-password.ts`<br/>`verify-partner-contact-phone-registration.ts` |
| `packages/shared/src/types/branding.ts` | `verify-console-plain-copy.mjs`<br/>`verify-branding.ts` |
| `packages/shared/src/types/campusRecruitmentStats.ts` | `verify-campus-recruitment-stats.ts` |
| `packages/shared/src/types/company.ts` | `verify-companies.ts` |
| `packages/shared/src/types/complianceCopy.ts` | `verify-fusion-w3.mjs`<br/>`verify-kiosk-ai-label-copy.mjs`<br/>`verify-legal-retention-copy.mjs`<br/>`verify-lightflow-k2c-interview.mjs`<br/>`verify-pii-redaction-contract.mjs`<br/>`verify-resume-diagnosis-flow-ui.mjs`<br/>`verify-compliance-copy.mjs`<br/>`verify-ai-safety-aigc.ts` |
| `packages/shared/src/types/consoleScreen.ts` | `verify-console-screen-ui.mjs` |
| `packages/shared/src/types/contractReview.ts` | `verify-contract-review-contract.ts` |
| `packages/shared/src/types/copyJob.ts` | `verify-copy-c1a.ts` |
| `packages/shared/src/types/device.ts` | `verify-terminal-device-config.ts` |
| `packages/shared/src/types/fairDto.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-fair-stats-truth.ts` |
| `packages/shared/src/types/file.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-file-retention-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-contract-review-contract.ts` |
| `packages/shared/src/types/job.ts` | `verify-job-quality-dashboard-ui.mjs`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-job-ai.ts`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-jobfair-checkin.ts` |
| `packages/shared/src/types/jobMaterials.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-resume-template-fill.ts` |
| `packages/shared/src/types/jobRequirementStats.ts` | `verify-job-requirement-stats.ts` |
| `packages/shared/src/types/kioskApp.ts` | `verify-terminal-device-config.ts` |
| `packages/shared/src/types/legalDocs.ts` | `verify-legal-doc-version.ts` |
| `packages/shared/src/types/license.ts` | `verify-license-state.ts` |
| `packages/shared/src/types/member-privacy.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-member-data-request-contract.ts`<br/>`verify-member-step-up.helpers.ts`<br/>`verify-member-step-up.ts`<br/>`verify-wave2-account-rebind.ts` |
| `packages/shared/src/types/memberAssets.ts` | `verify-jobfair-checkin.ts` |
| `packages/shared/src/types/memberBenefits.ts` | `verify-ai-contract-mirror.mjs`<br/>`verify-ai-quota.ts` |
| `packages/shared/src/types/memberPrintOrders.ts` | `verify-member-print-orders-ui.mjs`<br/>`verify-member-order-timeline.ts` |
| `packages/shared/src/types/memberPrivacy.ts` | `verify-user-closure-ui.mjs`<br/>`verify-data-request-ui.mjs`<br/>`verify-ai-usage-retention.ts`<br/>`verify-member-data-request-contract.ts` |
| `packages/shared/src/types/mockInterview.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-down-fallbacks.mjs`<br/>`verify-profile-commercial-first-batch.mjs` |
| `packages/shared/src/types/officialChannel.ts` | `verify-official-channels.ts` |
| `packages/shared/src/types/partner.ts` | `verify-admin-parked-recruitment-ui.mjs`<br/>`verify-console-privacy-copy.mjs`<br/>`verify-org-type-enum-sync.ts`<br/>`verify-partner-smart-campus.ts` |
| `packages/shared/src/types/payment.ts` | `verify-price-single-source.mjs`<br/>`verify-admin-order-filters.ts` |
| `packages/shared/src/types/print.ts` | `verify-print-parameter-capability.mjs`<br/>`verify-print-truth-hardening.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-print-parameter-capability.ts` |
| `packages/shared/src/types/printScanCapability.ts` | `verify-admin-print-scan.ts`<br/>`verify-copy-c1a.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-scan-device-sessions.ts` |
| `packages/shared/src/types/printSign.ts` | `verify-profile-commercial-first-batch.mjs` |
| `packages/shared/src/types/scanDeletionAudit.ts` | `verify-copy-c1a.ts`<br/>`verify-scan-deletion-audit-reporting.ts` |
| `packages/shared/src/types/scanTask.ts` | `verify-scan-session-truth.mjs`<br/>`verify-contract-review-contract.ts`<br/>`verify-scan-device-settings.ts` |
| `packages/shared/src/types/selfAssessment.ts` | `verify-compliance.ts` |
| `packages/shared/src/types/toolboxMicroApp.ts` | `verify-toolbox-ai-skill-intents.ts`<br/>`verify-toolbox-micro-app-platform.ts` |
| `packages/shared/src/types/uploadSession.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-contract-review-contract.ts` |

</details>

<details>
<summary><code>packages/ui/package.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `packages/ui/package.json` | `verify-console-plain-copy.mjs` |

</details>

<details>
<summary><code>packages/ui/src/</code> — 29 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `packages/ui/src/components/Drawer.tsx` | `verify-admin-users-ui.mjs` |
| `packages/ui/src/components/KioskPageFrame.tsx` | `verify-kiosk-visual-unity.mjs` |
| `packages/ui/src/components/KioskTopbar.tsx` | `verify-kiosk-visual-unity.mjs` |
| `packages/ui/src/index.ts` | `verify-fusion-youth-foundation.mjs`<br/>`verify-service-desk-foundation.mjs` |
| `packages/ui/src/layouts/AdminLayout.tsx` | `verify-service-desk-foundation.mjs` |
| `packages/ui/src/layouts/KioskLayout.tsx` | `verify-fusion-shell.mjs`<br/>`verify-kiosk-visual-unity.mjs`<br/>`verify-service-desk-foundation.mjs` |
| `packages/ui/src/layouts/PartnerLayout.tsx` | `verify-service-desk-foundation.mjs` |
| `packages/ui/src/screen/ScreenFleetWall.tsx` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/screen/ScreenFrame.tsx` | `verify-console-screen-details.mjs`<br/>`verify-console-screen-ui.mjs` |
| `packages/ui/src/screen/ScreenPrimitives.tsx` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/screen/screenCopy.ts` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/screen/twin/TwinCharts.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-console-batch6-copy.mjs`<br/>`verify-console-screen-ui.mjs` |
| `packages/ui/src/screen/twin/TwinFrame.tsx` | `verify-console-screen-details.mjs` |
| `packages/ui/src/screen/twin/TwinInfoFlow.tsx` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/screen/twin/TwinPanel.tsx` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/screen/twin/TwinShell.tsx` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/screen/twin/TwinTerminalBoard.tsx` | `verify-console-batch5-copy.mjs`<br/>`verify-console-batch6-copy.mjs`<br/>`verify-console-screen-details.mjs`<br/>`verify-console-screen-ui.mjs` |
| `packages/ui/src/styles/fusion-youth.css` | `verify-kiosk-visual-unity.mjs`<br/>`verify-fusion-youth-foundation.mjs` |
| `packages/ui/src/styles/kiosk-components.css` | `verify-kiosk-visual-unity.mjs` |
| `packages/ui/src/styles/kiosk-shell.css` | `verify-kiosk-visual-unity.mjs` |
| `packages/ui/src/styles/ops-screen-blocks.css` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/styles/ops-screen-scale.css` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/styles/ops-screen.css` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/styles/service-desk.css` | `verify-service-desk-foundation.mjs` |
| `packages/ui/src/styles/twin-screen-3d.css` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/styles/twin-screen-layout.css` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/styles/twin-screen-parts.css` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/styles/twin-screen.css` | `verify-console-screen-ui.mjs` |
| `packages/ui/src/theme/visualTheme.ts` | `verify-fusion-youth-foundation.mjs`<br/>`verify-service-desk-foundation.mjs` |

</details>

<details>
<summary><code>scripts/audit-action-codes.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/audit-action-codes.mjs` | `verify-console-plain-copy.mjs` |

</details>

<details>
<summary><code>scripts/ci-gate-exemptions.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/ci-gate-exemptions.json` | `verify-ci-gate-coverage.mjs` |

</details>

<details>
<summary><code>scripts/fixture-time-bomb-baseline.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/fixture-time-bomb-baseline.json` | `verify-fixture-time-bombs.mjs` |

</details>

<details>
<summary><code>scripts/generate-project-graph.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/generate-project-graph.mjs` | `orphans.mjs` |

</details>

<details>
<summary><code>scripts/lib/verify-datetime-pagination.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/lib/verify-datetime-pagination.mjs` | `verify-datetime-honesty.mjs` |

</details>

<details>
<summary><code>scripts/mock-server-contract-bindings.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/mock-server-contract-bindings.json` | `verify-mock-server-contract.mjs` |

</details>

<details>
<summary><code>scripts/prod-readonly-probe.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/prod-readonly-probe.mjs` | `verify-prod-readonly-probe.mjs` |

</details>

<details>
<summary><code>scripts/project-graph-query.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/project-graph-query.mjs` | `orphans.mjs` |

</details>

<details>
<summary><code>scripts/project-graph/backend.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/project-graph/backend.mjs` | `build.mjs` |

</details>

<details>
<summary><code>scripts/project-graph/build.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/project-graph/build.mjs` | `generate-project-graph.mjs` |

</details>

<details>
<summary><code>scripts/project-graph/frontend.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/project-graph/frontend.mjs` | `build.mjs` |

</details>

<details>
<summary><code>scripts/project-graph/gates.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/project-graph/gates.mjs` | `build.mjs`<br/>`verify-ci-gate-coverage.mjs` |

</details>

<details>
<summary><code>scripts/project-graph/orphans.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/project-graph/orphans.mjs` | `generate-project-graph.mjs`<br/>`project-graph-query.mjs`<br/>`build.mjs`<br/>`render.mjs` |

</details>

<details>
<summary><code>scripts/project-graph/render.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/project-graph/render.mjs` | `generate-project-graph.mjs` |

</details>

<details>
<summary><code>scripts/project-graph/repo.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/project-graph/repo.mjs` | `generate-project-graph.mjs`<br/>`project-graph-query.mjs`<br/>`backend.mjs`<br/>`build.mjs`<br/>`frontend.mjs`<br/>`gates.mjs`<br/>`orphans.mjs`<br/>`verify-ci-gate-coverage.mjs` |

</details>

<details>
<summary><code>scripts/release-bundle/bos-object.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/release-bundle/bos-object.mjs` | `verify-release-bundle.mjs` |

</details>

<details>
<summary><code>scripts/verify-ci-gate-coverage.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/verify-ci-gate-coverage.mjs` | `verify-policy-eligibility-authoring.ts` |

</details>

<details>
<summary><code>scripts/verify-fixture-time-bombs.mjs/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `scripts/verify-fixture-time-bombs.mjs` | `verify-fixture-time-bombs.mjs` |

</details>

<details>
<summary><code>services/api/.env.example/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `services/api/.env.example` | `verify-cleanup-contract.mjs` |

</details>

<details>
<summary><code>services/api/fixtures/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `services/api/fixtures/zh-cmap.pdf` | `verify-pdf-cmap.ts` |

</details>

<details>
<summary><code>services/api/package.json/</code> — 1 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `services/api/package.json` | `verify-print-queue-timeout-copy.cjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-contract-review-preprod-readiness.ts`<br/>`verify-file-assets-trial-acceptance.ts`<br/>`verify-job-info-ai-real-acceptance.ts`<br/>`verify-policy-eligibility-authoring.ts`<br/>`verify-profile-commercial-first-batch-acceptance.ts`<br/>`verify-toolbox-ai-skill-intents.ts`<br/>`verify-toolbox-ai-skill-real-acceptance.ts`<br/>`verify-toolbox-governance-acceptance.ts`<br/>`verify-toolbox-micro-app-platform.ts`<br/>`verify-toolbox-preprod-acceptance.ts` |

</details>

<details>
<summary><code>services/api/prisma/</code> — 44 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `services/api/prisma/migrations/20260629120000_add_terminal_device_profile/migration.sql` | `verify-partner-smart-campus.ts`<br/>`verify-terminal-device-config.ts` |
| `services/api/prisma/migrations/20260629123000_add_terminal_toolbox_config/migration.sql` | `verify-partner-smart-campus.ts`<br/>`verify-terminal-device-config.ts` |
| `services/api/prisma/migrations/20260701123000_add_toolbox_launch_events/migration.sql` | `verify-toolbox-launch-events.ts` |
| `services/api/prisma/migrations/20260702002000_add_toolbox_governance/migration.sql` | `verify-toolbox-review-workflow.ts` |
| `services/api/prisma/migrations/20260705193000_add_terminal_bind_code/migration.sql` | `verify-terminal-bind-code.ts` |
| `services/api/prisma/migrations/20260706070000_add_db_load_indexes/migration.sql` | `verify-db-load-indexes.ts` |
| `services/api/prisma/migrations/20260711120000_add_fair_material_print_bridge/migration.sql` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/prisma/migrations/20260712090000_add_job_fit_anonymous_consent/migration.sql` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/prisma/migrations/20260716193000_add_partner_account_tombstone/migration.sql` | `verify-admin-orgs-delete-schema.ts` |
| `services/api/prisma/migrations/20260717090000_add_member_account_status/migration.sql` | `verify-member-account-status.ts` |
| `services/api/prisma/migrations/20260717130000_extend_user_data_requests/migration.sql` | `verify-member-data-request-contract.ts` |
| `services/api/prisma/migrations/20260717140000_complete_member_data_export/migration.sql` | `verify-member-data-request-contract.ts` |
| `services/api/prisma/migrations/20260718143000_add_partner_password_proof_state/migration.sql` | `verify-admin-orgs-delete-schema.ts`<br/>`verify-partner-account-action-schema.ts` |
| `services/api/prisma/migrations/20260724200000_guard_planned_terminal_updates/migration.sql` | `verify-free-print-quota.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-queue-timeout.ts` |
| `services/api/prisma/migrations/20260726003000_guard_retired_terminal/migration.sql` | `verify-free-print-quota.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-queue-timeout.ts` |
| `services/api/prisma/migrations/20260901090000_add_agent_release_observation/migration.sql` | `verify-release-observation-contract.mjs` |
| `services/api/prisma/migrations/20260913210000_add_scan_input_lockout_telemetry/migration.sql` | `verify-scan-input-lockout-telemetry.ts` |
| `services/api/prisma/migrations/20260929230000_ai_usage_retention_summary/migration.sql` | `verify-ai-usage-retention.ts` |
| `services/api/prisma/migrations/20261102090000_add_terminal_daily_free_print_sides/migration.sql` | `verify-free-print-quota.ts` |
| `services/api/prisma/migrations/20261104150000_add_terminal_heartbeat_printer_queue/migration.sql` | `verify-terminal-printer-queue.ts` |
| `services/api/prisma/migrations/20261111120000_add_terminal_heartbeat_print_completion/migration.sql` | `verify-print-completion-evidence.ts` |
| `services/api/prisma/migrations/20261114170000_service_order_open_ref/migration.sql` | `verify-service-order-interview-report.ts` |
| `services/api/prisma/postgres/migrations/20260701123000_add_toolbox_launch_events/migration.sql` | `verify-toolbox-launch-events.ts` |
| `services/api/prisma/postgres/migrations/20260702002000_add_toolbox_governance/migration.sql` | `verify-toolbox-review-workflow.ts` |
| `services/api/prisma/postgres/migrations/20260706070000_add_db_load_indexes/migration.sql` | `verify-db-load-indexes.ts` |
| `services/api/prisma/postgres/migrations/20260711120000_add_fair_material_print_bridge/migration.sql` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/prisma/postgres/migrations/20260712090000_add_job_fit_anonymous_consent/migration.sql` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/prisma/postgres/migrations/20260716193000_add_partner_account_tombstone/migration.sql` | `verify-admin-orgs-delete-schema.ts` |
| `services/api/prisma/postgres/migrations/20260717090000_add_member_account_status/migration.sql` | `verify-member-account-status.ts` |
| `services/api/prisma/postgres/migrations/20260717130000_extend_user_data_requests/migration.sql` | `verify-member-data-request-contract.ts` |
| `services/api/prisma/postgres/migrations/20260717140000_complete_member_data_export/migration.sql` | `verify-member-data-request-contract.ts` |
| `services/api/prisma/postgres/migrations/20260718143000_add_partner_password_proof_state/migration.sql` | `verify-admin-orgs-delete-schema.ts`<br/>`verify-partner-account-action-schema.ts` |
| `services/api/prisma/postgres/migrations/20260724165000_repair_terminal_bind_code/migration.sql` | `verify-terminal-bind-code.ts` |
| `services/api/prisma/postgres/migrations/20260901090000_add_agent_release_observation/migration.sql` | `verify-release-observation-contract.mjs` |
| `services/api/prisma/postgres/migrations/20260913210000_add_scan_input_lockout_telemetry/migration.sql` | `verify-scan-input-lockout-telemetry.ts` |
| `services/api/prisma/postgres/migrations/20260929230000_ai_usage_retention_summary/migration.sql` | `verify-ai-usage-retention.ts` |
| `services/api/prisma/postgres/migrations/20261003090000_member_closure_storage_deletion/migration.sql` | `verify-first-order-migrations.ts`<br/>`verify-http-exception-filter.ts` |
| `services/api/prisma/postgres/migrations/20261102090000_add_terminal_daily_free_print_sides/migration.sql` | `verify-free-print-quota.ts` |
| `services/api/prisma/postgres/migrations/20261104150000_add_terminal_heartbeat_printer_queue/migration.sql` | `verify-terminal-printer-queue.ts` |
| `services/api/prisma/postgres/migrations/20261111120000_add_terminal_heartbeat_print_completion/migration.sql` | `verify-print-completion-evidence.ts` |
| `services/api/prisma/postgres/schema.prisma` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-admin-orgs-delete-schema.ts`<br/>`verify-ai-usage-retention.ts`<br/>`verify-branding-license-migrations.ts`<br/>`verify-copy-c1a.ts`<br/>`verify-db-load-indexes.ts`<br/>`verify-first-order-migrations.ts`<br/>`verify-job-ai.ts`<br/>`verify-job-application-track.ts`<br/>`verify-job-fit-governance.ts`<br/>`verify-job-headcount.ts`<br/>`verify-jobfair-checkin.ts`<br/>`verify-legal-doc-version.ts`<br/>`verify-license-state.ts`<br/>`verify-member-account-status.ts`<br/>`verify-member-data-request-contract.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-partner-account-action-schema.ts`<br/>`verify-policy-eligibility.ts`<br/>`verify-recruitment-capability-gate.ts`<br/>`verify-recruitment-p1-schema.ts`<br/>`verify-release-observation-contract.mjs`<br/>`verify-scan-input-lockout-telemetry.ts`<br/>`verify-terminal-bind-code.ts`<br/>`verify-terminal-charge-binding-race.ts`<br/>`verify-terminal-charge-public-reset.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-network-diagnostics.ts`<br/>`verify-terminal-printer-queue.ts`<br/>`verify-toolbox-launch-events.ts`<br/>`verify-toolbox-review-workflow.ts` |
| `services/api/prisma/schema.prisma` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-admin-orgs-delete-schema.ts`<br/>`verify-ai-usage-retention.ts`<br/>`verify-ai-user-text-retention.ts`<br/>`verify-branding-license-migrations.ts`<br/>`verify-copy-c1a.ts`<br/>`verify-db-load-indexes.ts`<br/>`verify-first-order-migrations.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-job-ai.ts`<br/>`verify-job-application-track.ts`<br/>`verify-job-fit-governance.ts`<br/>`verify-job-headcount.ts`<br/>`verify-jobfair-checkin.ts`<br/>`verify-legal-doc-version.ts`<br/>`verify-license-state.ts`<br/>`verify-member-account-status.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-request-contract.ts`<br/>`verify-partner-account-action-schema.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-policy-eligibility.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-recruitment-capability-gate.ts`<br/>`verify-recruitment-p1-schema.ts`<br/>`verify-release-observation-contract.mjs`<br/>`verify-scan-input-lockout-telemetry.ts`<br/>`verify-support-contact.ts`<br/>`verify-terminal-bind-code.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-network-diagnostics.ts`<br/>`verify-terminal-printer-queue.ts`<br/>`verify-toolbox-launch-events.ts`<br/>`verify-toolbox-review-workflow.ts` |
| `services/api/prisma/seed-guard.ts` | `verify-demo-seed-guard.ts` |
| `services/api/prisma/seed.ts` | `verify-partner-account-action-schema.ts` |

</details>

<details>
<summary><code>services/api/scripts/</code> — 213 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `services/api/scripts/backfill-org-content-trust.ts` | `verify-policy-scope.ts` |
| `services/api/scripts/backfill-terminal-credentials.ts` | `verify-terminal-bind-code.ts` |
| `services/api/scripts/change-password-verify-target.ts` | `verify-change-password-target-guard.ts`<br/>`verify-change-password.ts` |
| `services/api/scripts/check-resume-optimize-live.ts` | `verify-resume-optimize-live-gate.ts` |
| `services/api/scripts/console-screen-printed-visits-cases-04.ts` | `verify-console-screen-printed-visits.ts` |
| `services/api/scripts/console-screen-snapshot-cases-18.ts` | `verify-console-screen-snapshot.ts` |
| `services/api/scripts/console-screen-usage-cases-01.ts` | `verify-partner-stats-contract.ts` |
| `services/api/scripts/console-screen-usage-cases-07.ts` | `verify-console-screen-usage.ts` |
| `services/api/scripts/d2-release-fixture.mjs` | `d2-docker-drill.mjs`<br/>`drill.mjs` |
| `services/api/scripts/d2-same-host/contract.mjs` | `drill.mjs`<br/>`verify-contract.mjs` |
| `services/api/scripts/d2-same-host/control-plane.mjs` | `drill.mjs`<br/>`managed-scope.mjs`<br/>`verify-contract.mjs` |
| `services/api/scripts/d2-same-host/diagnostics.mjs` | `drill.mjs`<br/>`verify-contract.mjs` |
| `services/api/scripts/d2-same-host/governance-contract.mjs` | `governance-git.mjs`<br/>`governance-invocation.mjs`<br/>`governance-reservation.mjs`<br/>`governance-state.mjs`<br/>`governance-store.mjs`<br/>`governance.mjs`<br/>`invocation-worker-fixture.mjs`<br/>`reservation-worker-fixture.mjs`<br/>`verify-governance-crash.mjs`<br/>`verify-governance-git.mjs`<br/>`verify-governance-invocation.mjs`<br/>`verify-governance-reservation.mjs`<br/>`verify-governance-store.mjs`<br/>`verify-governance-wiring.mjs`<br/>`verify-governance.mjs` |
| `services/api/scripts/d2-same-host/governance-git.mjs` | `governance-invocation.mjs`<br/>`governance-reservation.mjs`<br/>`governance.mjs`<br/>`verify-governance-git.mjs` |
| `services/api/scripts/d2-same-host/governance-invocation.mjs` | `governance.mjs` |
| `services/api/scripts/d2-same-host/governance-reservation.mjs` | `governance.mjs`<br/>`verify-governance-reservation.mjs` |
| `services/api/scripts/d2-same-host/governance-state.mjs` | `governance-invocation.mjs`<br/>`governance-reservation.mjs` |
| `services/api/scripts/d2-same-host/governance-store.mjs` | `governance-invocation.mjs`<br/>`governance-reservation.mjs`<br/>`governance.mjs` |
| `services/api/scripts/d2-same-host/governance-wiring-contract.mjs` | `governance-contract.mjs` |
| `services/api/scripts/d2-same-host/governance.mjs` | `invocation-worker-fixture.mjs`<br/>`reservation-worker-fixture.mjs`<br/>`verify-governance-crash.mjs`<br/>`verify-governance-git.mjs`<br/>`verify-governance-invocation.mjs`<br/>`verify-governance-reservation.mjs`<br/>`verify-governance-store.mjs` |
| `services/api/scripts/d2-same-host/invocation-worker-fixture.mjs` | `verify-governance-invocation.mjs` |
| `services/api/scripts/d2-same-host/reservation-worker-fixture.mjs` | `verify-governance-crash.mjs` |
| `services/api/scripts/d2-same-host/verify-cleanup-contract.mjs` | `verify-contract.mjs` |
| `services/api/scripts/d2-same-host/verify-governance-crash.mjs` | `verify-governance.mjs` |
| `services/api/scripts/d2-same-host/verify-governance-git.mjs` | `verify-governance.mjs` |
| `services/api/scripts/d2-same-host/verify-governance-invocation.mjs` | `verify-governance.mjs` |
| `services/api/scripts/d2-same-host/verify-governance-reservation.mjs` | `verify-governance.mjs` |
| `services/api/scripts/d2-same-host/verify-governance-store.mjs` | `verify-governance.mjs` |
| `services/api/scripts/d2-same-host/verify-governance-wiring.mjs` | `verify-governance.mjs` |
| `services/api/scripts/deploy-data-safety-gate.ts` | `verify-deploy-data-safety-gate.ts` |
| `services/api/scripts/lib/console-hosting-flag-assertions.ts` | `verify-partner-source-capabilities.ts` |
| `services/api/scripts/lib/recruitment-hosting-default-probe.ts` | `verify-recruitment-hosting-default-off.ts` |
| `services/api/scripts/lib/verify-fair-residue.ts` | `verify-activity-logs.ts`<br/>`verify-admin-fairs.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-partner-edit.ts`<br/>`verify-public-fair-demo-guard.ts` |
| `services/api/scripts/lib/verify-governed-job-fit-runtime.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-governed-job-fit.ts` |
| `services/api/scripts/preflight-legal-docs.mjs` | `verify-deploy-gates-in-sync.mjs`<br/>`verify-deploy-rollback.mjs`<br/>`verify-legal-docs-preflight.mjs` |
| `services/api/scripts/preflight-production-gates.mjs` | `verify-deploy-gates-in-sync.mjs`<br/>`verify-deploy-rollback.mjs` |
| `services/api/scripts/rclone-offsite.conf.example` | `verify-backup-ops.mjs` |
| `services/api/scripts/recruitment-wave2-restored-dry-run.ts` | `verify-recruitment-wave2-readonly.ts` |
| `services/api/scripts/release-provenance-fixture.ts` | `verify-release-genesis.ts`<br/>`verify-release-provenance.ts` |
| `services/api/scripts/restore-offsite-drill.sh` | `verify-backup-ops.mjs` |
| `services/api/scripts/scan-lease-contract.helper.ts` | `verify-scan-tasks.ts` |
| `services/api/scripts/support/admin-phone-search-http.ts` | `verify-internal-accounts.ts`<br/>`verify-member-benefits-admin.ts` |
| `services/api/scripts/support/admin-phone-transfer-security-cases.ts` | `verify-admin-phone-transfer.ts` |
| `services/api/scripts/support/admin-phone-transfer-static-contract.ts` | `verify-admin-phone-transfer.ts` |
| `services/api/scripts/support/admin-users-phone-search-cases.ts` | `verify-admin-users.ts` |
| `services/api/scripts/support/ai-artifact-print-pii-gate.ts` | `verify-print-jobs.ts` |
| `services/api/scripts/support/boot-api-child.ts` | `verify-admin-session-revocation.ts`<br/>`verify-error-observability.ts`<br/>`verify-internal-login-real-redis.ts`<br/>`verify-redis-degradation-truth.ts`<br/>`verify-trtc-llm-proxy.ts` |
| `services/api/scripts/support/branding-license-support.ts` | `verify-brand-logo-image.ts`<br/>`verify-branding.ts`<br/>`verify-license-state.ts` |
| `services/api/scripts/support/content-pipeline-fixtures.ts` | `verify-content-pipeline-e2e.ts` |
| `services/api/scripts/support/content-pipeline-harness.ts` | `verify-content-pipeline-e2e.ts`<br/>`verify-org-device-alert-http.ts`<br/>`verify-print-reliability-http.ts` |
| `services/api/scripts/support/copy-c1c-verification.ts` | `verify-copy-c1b.ts` |
| `services/api/scripts/support/copy-c1e-verification.ts` | `verify-copy-c1b.ts` |
| `services/api/scripts/support/dead-redis-gate-env.ts` | `verify-admin-session-revocation.ts`<br/>`verify-error-observability.ts`<br/>`verify-redis-degradation-truth.ts` |
| `services/api/scripts/support/ephemeral-redis-self-check.ts` | `verify-internal-login-real-redis.ts` |
| `services/api/scripts/support/ephemeral-redis-server.ts` | `verify-admin-session-revocation.ts`<br/>`verify-internal-login-real-redis.ts` |
| `services/api/scripts/support/first-order-fixture.ts` | `verify-first-order-http.ts` |
| `services/api/scripts/support/first-order-review-boundaries.ts` | `verify-first-order-http.ts` |
| `services/api/scripts/support/inmemory-redis-server.ts` | `verify-upload-scene.ts` |
| `services/api/scripts/support/internal-auth-verify-harness.ts` | `verify-admin-login-hardening.ts`<br/>`verify-admin-phone-transfer.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-member-auth-races.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-pii-manual-confirm.ts`<br/>`verify-sms-budget.ts`<br/>`verify-sms-egress-limits.ts` |
| `services/api/scripts/support/isolated-verification-database.ts` | `verify-admin-fulfillment-lists.ts`<br/>`verify-admin-login-hardening.ts`<br/>`verify-admin-order-filters.ts`<br/>`verify-admin-printer-output.ts`<br/>`verify-admin-session-revocation.ts`<br/>`verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-quota.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-ai-usage-retention.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-branding.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-community-daily-brief.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-copy-c1a.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-copy-quota.ts`<br/>`verify-demo-company-unpublish.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-file-admin-delete-audit-postgres.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-file-cleanup-cas-ledger.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-internal-accounts-postgres.ts`<br/>`verify-internal-accounts.ts`<br/>`verify-internal-login-real-redis.ts`<br/>`verify-invoice-http.ts`<br/>`verify-invoice-real-db.ts`<br/>`verify-isolated-verification-database.ts`<br/>`verify-job-review.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-kiosk-anonymous-feedback.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-request-truth.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-member-print-orders.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-official-channels.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pg-lock-timeout-postgres.ts`<br/>`verify-pg-serialization-conflict-postgres.ts`<br/>`verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pii-manual-confirm.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-publish-gates.ts`<br/>`verify-policy-scope.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-queue-timeout.ts`<br/>`verify-print-retry-lock-postgres.ts`<br/>`verify-recruitment-emergency-scope.ts`<br/>`verify-recruitment-hosting-default-off.ts`<br/>`verify-redis-degradation-truth.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-scan-device-b4.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-scan-device-b9.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-scan-return-documents.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-order-open-ref-postgres.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-binding-race.ts`<br/>`verify-terminal-charge-public-reset.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-upload-sessions-faults.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/scripts/support/license-harness.ts` | `verify-license-runtime.ts`<br/>`verify-license-writes.ts`<br/>`verify-license.ts` |
| `services/api/scripts/support/llm-pii-callsite-checks.ts` | `verify-llm-input-pii-mask.ts` |
| `services/api/scripts/support/member-closure-invoices.ts` | `verify-member-closure.ts` |
| `services/api/scripts/support/member-closure-verification.ts` | `verify-member-closure.ts` |
| `services/api/scripts/support/member-wx-resignin-cases.ts` | `verify-member-auth.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-concurrent-reconcile.ts` | `verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-credits.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-delivery.ts` | `verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-hardening.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-interview-report-bridge.ts` | `verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-notify-goods.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-orders.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-p2-redeem.ts` | `verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-p2-refund.ts` | `verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-reconcile-edge.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/scripts/support/miniapp-virtual-pay-reconcile.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/scripts/support/minimal-pdf.ts` | `verify-derivation-kind.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-print-jobs.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/scripts/support/partner-account-action-static-contract.ts` | `verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action.ts` |
| `services/api/scripts/support/partner-terminal-ops-cases.ts` | `verify-partner-stats-contract.ts` |
| `services/api/scripts/support/pay-attempt-charge-recheck-cases.ts` | `verify-terminal-charge-settings.ts` |
| `services/api/scripts/support/payment-callback-race-cases.ts` | `verify-payment-flow.ts` |
| `services/api/scripts/support/personal-charge-channel-cases.ts` | `verify-terminal-charge-settings.ts` |
| `services/api/scripts/support/pickup-arrival-p2b8-channel-business-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b8-channel-fault-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b8-channel-steps-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b8-close-race-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b8-fault-text-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b8-release-outcome-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b8-sum-claim-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b8-verify-race-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-abnormal-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-answer-outside-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-channel-amount-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-channel-submitted-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-detail-flag-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-local-write-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-multi-refund-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-registration-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-submit-write-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9-verify-reason-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9d-abnormal-24h-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9d-conflict-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9d-multi-fail-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9d-query-channel-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9d-reg-amount-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9d-stale-atomic-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9d-verified-guard-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-p2b9e-notify-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/pickup-arrival-price-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts` |
| `services/api/scripts/support/png-fixtures.ts` | `verify-brand-logo-image.ts`<br/>`verify-branding.ts` |
| `services/api/scripts/support/policy-one-step-http-cases.ts` | `verify-content-pipeline-e2e.ts` |
| `services/api/scripts/support/policy-publish-fixture.ts` | `verify-content-trust-publish-gate.ts`<br/>`verify-policies.ts`<br/>`verify-policy-eligibility-authoring.ts`<br/>`verify-policy-eligibility.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-publish-gates.ts` |
| `services/api/scripts/support/preview-url-takeaway-cases.ts` | `verify-resume-report-export.ts` |
| `services/api/scripts/support/recruitment-wave2-full-inventory.ts` | `verify-recruitment-wave2-full-inventory.ts` |
| `services/api/scripts/support/recruitment-wave2-public-snapshot.ts` | `verify-recruitment-wave2-full-inventory.ts` |
| `services/api/scripts/support/resume-optimize-after-match-r1h.ts` | `verify-resume-optimize.ts` |
| `services/api/scripts/support/resume-optimize-after-match.ts` | `verify-resume-optimize.ts` |
| `services/api/scripts/support/resume-optimize-export-contract.ts` | `verify-resume-optimize.ts` |
| `services/api/scripts/support/resume-optimize-fetch-stub.ts` | `verify-resume-optimize.ts` |
| `services/api/scripts/support/resume-optimize-original-content.ts` | `verify-resume-optimize.ts` |
| `services/api/scripts/support/resume-optimize-regression-corpus.ts` | `verify-resume-optimize.ts` |
| `services/api/scripts/support/scan-panel-wording.ts` | `verify-scan-tasks.ts` |
| `services/api/scripts/support/serializable-race-barrier.ts` | `verify-first-admin-bootstrap-postgres.ts`<br/>`verify-pg-serialization-conflict-postgres.ts`<br/>`verify-print-retry-lock-postgres.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-order-open-ref-postgres.ts` |
| `services/api/scripts/support/service-order-p2b9d-abnormal-cases.ts` | `verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts`<br/>`verify-service-orders.ts` |
| `services/api/scripts/support/service-order-verify-fixture.ts` | `verify-service-order-sandbox-simulate.ts`<br/>`verify-service-orders-charge.ts`<br/>`verify-service-orders-concurrency.ts`<br/>`verify-service-orders-settle.ts`<br/>`verify-service-orders.ts` |
| `services/api/scripts/support/sqlite-cli.ts` | `verify-scan-tasks.ts` |
| `services/api/scripts/support/takeaway-callers.ts` | `verify-resume-export-formats.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-report-export.ts` |
| `services/api/scripts/support/takeaway-ttl.ts` | `verify-cos-files.ts`<br/>`verify-mock-interview.ts`<br/>`verify-print-jobs.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-report-export.ts` |
| `services/api/scripts/support/terminal-charge-fixture.ts` | `verify-admin-billing.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pricing.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-jobs.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-orders-concurrency.ts`<br/>`verify-service-orders-settle.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/scripts/support/trtc-llm-proxy-fixture.ts` | `verify-trtc-llm-proxy.ts` |
| `services/api/scripts/support/trtc-llm-proxy-turn-cases.ts` | `verify-trtc-llm-proxy.ts` |
| `services/api/scripts/support/upload-session-verifier.ts` | `verify-upload-sessions-bind.ts`<br/>`verify-upload-sessions-faults.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions-signature.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/scripts/support/verify-policy-scope-env.cjs` | `verify-policy-scope.ts` |
| `services/api/scripts/unpublish-demo-companies.ts` | `verify-demo-company-unpublish.ts` |
| `services/api/scripts/verify-admin-fairs.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-ai-access.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-ai-cost-runtime.ts` | `verify-ai-cost-coverage.ts` |
| `services/api/scripts/verify-ai-cost-ui-coverage.ts` | `verify-ai-cost-coverage.ts` |
| `services/api/scripts/verify-assistant-voice.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-beijing-display-time.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-benefit-redemption.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `services/api/scripts/verify-career-plan-degraded.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-career-plan.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-change-password.ts` | `run-verify-change-password.mjs` |
| `services/api/scripts/verify-console-screen-printed-visits.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-conversation-memory-forget-inflight.ts` | `verify-conversation-memory-forget-logout-switch.ts`<br/>`verify-conversation-memory-forget.ts` |
| `services/api/scripts/verify-conversation-memory-forget-logout-switch.ts` | `verify-conversation-memory-forget.ts` |
| `services/api/scripts/verify-derivation-kind.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-document-page-count.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-fair-company-positions.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-fair-info-fields.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-fair-visit-plan.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-field-mapping-rule.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-file-assets-trial-acceptance.ts` | `verify-file-assets-trial-acceptance.ts` |
| `services/api/scripts/verify-governed-job-fit.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-job-ai-backend.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-job-ai-privacy.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-job-application-track.ts` | `verify-profile-resumes-notifications-inkpaper.mjs` |
| `services/api/scripts/verify-job-fit-governance.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-job-fit-print.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-job-fit.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-job-materials.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-job-materials.ts`<br/>`verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-jobfair-venue-guide.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-kiosk-cashier-ui.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-kiosk-job-board-switch.ts` | `verify-terminal-device-config.ts` |
| `services/api/scripts/verify-layout-outbound-realistic-extra.ts` | `verify-layout-outbound-realistic.ts` |
| `services/api/scripts/verify-legacy-pending-print-task-disposition.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-mask-outbound-harness.ts` | `verify-layout-mask-truncate.ts`<br/>`verify-mask-before-truncate.ts` |
| `services/api/scripts/verify-member-assets.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-member-data-request-truth.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-member-step-up-adversarial.ts` | `verify-member-step-up.ts` |
| `services/api/scripts/verify-member-step-up-http.ts` | `verify-member-step-up.ts` |
| `services/api/scripts/verify-member-step-up.helpers.ts` | `verify-member-step-up-adversarial.ts`<br/>`verify-member-step-up-http.ts`<br/>`verify-member-step-up.ts` |
| `services/api/scripts/verify-member-step-up.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-offline-agencies-page.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-order.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-org-type-enum-sync.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-partner-excel-import.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-partner-smart-campus.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-payment-flow.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `services/api/scripts/verify-payment-real-channels.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-policy-eligibility-authoring.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-policy-eligibility.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-policy-scope.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-print-completion-evidence.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-print-jobs.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-print-scan-first-release.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-print-sign.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/scripts/verify-production-real-services.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `services/api/scripts/verify-production-runtime-gates.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `services/api/scripts/verify-profile-commercial-first-batch-acceptance.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs` |
| `services/api/scripts/verify-q22b-digital-human-endpoint.ts` | `verify-ai-availability-alignment.ts` |
| `services/api/scripts/verify-q22b-manual-interview-http.ts` | `verify-ai-availability-alignment.ts` |
| `services/api/scripts/verify-recruitment-hosting-default-off.ts` | `verify-recruitment-hosting-default-off.ts` |
| `services/api/scripts/verify-recruitment-integration-readiness.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-recruitment-p1-preflight.ts` | `verify-recruitment-p1-schema.ts` |
| `services/api/scripts/verify-refund-idempotent.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-resume-ai-consent-wiring.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-resume-draft-versions.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-resume-export-draft-source.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-resume-export-formats.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-resume-generate.ts` | `verify-file-assets-trial-acceptance.ts` |
| `services/api/scripts/verify-resume-report-export.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-scan-input-lockout-telemetry.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-service-orders-charge.ts` | `verify-service-orders.ts` |
| `services/api/scripts/verify-service-orders-settle.ts` | `verify-service-orders.ts` |
| `services/api/scripts/verify-terminal-batch-activation.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-terminal-credentials.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-terminal-device-config.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-terminal-provisioning.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-terminal-test-print-seed-guard.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/scripts/verify-toolbox-ai-skill-intents.ts` | `verify-toolbox-ai-skill-real-acceptance.ts` |
| `services/api/scripts/verify-wave2-account-rebind.ts` | `verify-profile-commercial-first-batch.mjs` |

</details>

<details>
<summary><code>services/api/src/</code> — 766 个文件</summary>

| 文件 | 被这些门禁断言 |
| --- | --- |
| `services/api/src/activities/activities.controller.ts` | `verify-backend-p0-contracts.mjs` |
| `services/api/src/activity/activity.controller.ts` | `verify-activity-logs.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/activity/activity.service.ts` | `verify-activity-logs.ts`<br/>`verify-companies.ts`<br/>`verify-jobfair-checkin.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-policies.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/activity/activity.types.ts` | `probe-activity-favorites-44.mjs`<br/>`verify-activity-logs.ts`<br/>`verify-jobfair-checkin.ts` |
| `services/api/src/activity/me-activity.controller.ts` | `verify-activity-logs.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-policy-scope.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/admin-internal-accounts/admin-internal-accounts.module.ts` | `verify-internal-accounts.ts` |
| `services/api/src/admin-internal-accounts/admin-internal-accounts.service.ts` | `verify-internal-accounts-postgres.ts`<br/>`verify-internal-accounts.ts` |
| `services/api/src/admin-internal-accounts/backup-admin-create.service.ts` | `verify-internal-accounts-postgres.ts` |
| `services/api/src/admin-internal-accounts/backup-admin-emergency-enable.ts` | `verify-internal-accounts.ts` |
| `services/api/src/admin-ops/admin-alert-actions.service.ts` | `verify-admin-ops.ts` |
| `services/api/src/admin-ops/admin-alert-push.service.ts` | `verify-alert-push.cjs`<br/>`verify-org-device-alert.ts` |
| `services/api/src/admin-ops/admin-ops.controller.ts` | `verify-admin-ops.ts` |
| `services/api/src/admin-ops/admin-ops.service.ts` | `verify-admin-ops.ts`<br/>`verify-admin-print-outcome.ts` |
| `services/api/src/admin-ops/derived-alert-identity.ts` | `verify-service-desk-dashboard-ui.mjs`<br/>`verify-admin-ops.ts`<br/>`verify-free-print-quota.ts` |
| `services/api/src/admin-ops/derived-alerts.ts` | `verify-console-plain-copy.mjs`<br/>`verify-print-monitor-truth.ts`<br/>`verify-admin-ops.ts`<br/>`verify-alert-push.cjs`<br/>`verify-beijing-display-time.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-org-device-alert.ts`<br/>`verify-queue-dispatch-printer-status.ts`<br/>`verify-scan-device-b4.ts`<br/>`verify-scan-device-b9.ts`<br/>`verify-service-orders-concurrency.ts` |
| `services/api/src/admin-ops/derived-partner-incidents.ts` | `verify-org-device-alert.ts` |
| `services/api/src/admin-ops/derived-print-quota-alerts.ts` | `verify-copy-quota.ts` |
| `services/api/src/admin-ops/derived-scan-device-alerts.ts` | `verify-scan-device-b9.ts` |
| `services/api/src/admin-ops/device-alert-webhook.ts` | `verify-org-device-alert-http.ts`<br/>`verify-org-device-alert.ts` |
| `services/api/src/admin-ops/org-device-alert-push.ts` | `verify-org-device-alert-http.ts`<br/>`verify-org-device-alert.ts` |
| `services/api/src/admin-ops/org-device-alert-webhook.service.ts` | `verify-org-device-alert-http.ts`<br/>`verify-org-device-alert.ts` |
| `services/api/src/admin-orders-readonly/admin-orders-readonly.controller.ts` | `verify-admin-order-filters.ts` |
| `services/api/src/admin-orders-readonly/admin-orders-readonly.service.ts` | `verify-admin-order-filters.ts`<br/>`verify-admin-orders-readonly.ts`<br/>`verify-admin-pending-dispose.ts`<br/>`verify-admin-print-outcome.ts`<br/>`verify-api20-manual-refund.ts`<br/>`verify-copy-c1a.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-payment-flow.ts` |
| `services/api/src/admin-print-scan/admin-fulfillment-lists.controller.ts` | `verify-admin-fulfillment-lists.ts` |
| `services/api/src/admin-print-scan/admin-fulfillment-lists.ts` | `verify-admin-fulfillment-lists.ts` |
| `services/api/src/admin-print-scan/admin-print-scan.controller.ts` | `verify-free-print-quota.ts` |
| `services/api/src/admin-print-scan/admin-print-scan.module.ts` | `verify-admin-fulfillment-lists.ts` |
| `services/api/src/admin-print-scan/admin-print-scan.service.ts` | `verify-admin-print-scan.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-queue-timeout.ts`<br/>`verify-print-retry-lock-postgres.ts`<br/>`verify-refund-idempotent.ts` |
| `services/api/src/admin-print-scan/dto/list-print-scan-tasks.dto.ts` | `verify-admin-print-scan.ts` |
| `services/api/src/admin-users/admin-users.controller.ts` | `verify-admin-users.ts`<br/>`verify-member-closure.ts` |
| `services/api/src/admin-users/admin-users.service.ts` | `verify-admin-users.ts`<br/>`verify-member-closure.ts` |
| `services/api/src/admin-users/admin-users.types.ts` | `verify-admin-users.ts` |
| `services/api/src/admin-users/dto/list-admin-users.dto.ts` | `verify-admin-users.ts` |
| `services/api/src/advisor/advisor-artifact.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-advisor-qa-history-mask.ts`<br/>`verify-advisor-work.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-conversation-memory-forget.ts` |
| `services/api/src/advisor/advisor-artifact.types.ts` | `verify-advisor-work.ts` |
| `services/api/src/advisor/advisor-pdf.service.ts` | `verify-advisor-qa-history-mask.ts`<br/>`verify-advisor-work.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-cjk-font.ts` |
| `services/api/src/advisor/advisor-qa-memory.ts` | `verify-advisor-qa-history-mask.ts`<br/>`verify-conversation-epoch-ttl.ts`<br/>`verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget-logout-switch.ts`<br/>`verify-conversation-memory-forget.ts` |
| `services/api/src/advisor/advisor-retention.task.ts` | `verify-advisor-work.ts`<br/>`verify-ai-user-text-retention.ts` |
| `services/api/src/advisor/advisor-skills.ts` | `verify-advisor-qa-history-mask.ts`<br/>`verify-advisor-work.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-voice.ts` |
| `services/api/src/advisor/advisor.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget-logout-switch.ts`<br/>`verify-conversation-memory-forget.ts` |
| `services/api/src/advisor/advisor.module.ts` | `verify-ai-user-text-retention.ts`<br/>`verify-conversation-memory-forget.ts` |
| `services/api/src/advisor/advisor.service.ts` | `verify-advisor-qa-history-mask.ts`<br/>`verify-advisor-work.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-user-text-retention.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget-logout-switch.ts`<br/>`verify-conversation-memory-forget.ts` |
| `services/api/src/advisor/assistant-summary.service.ts` | `verify-ai-quota-coverage.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-ai-user-text-retention.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-mask-before-truncate.ts`<br/>`verify-resume-parse-intent-http.ts` |
| `services/api/src/advisor/llm-advisor.service.ts` | `verify-advisor-qa-history-mask.ts`<br/>`verify-advisor-work.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-device-fault.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-mask-before-truncate.ts` |
| `services/api/src/ai-access/admin-ai-access.controller.ts` | `verify-admin-ai-access-ui.mjs`<br/>`verify-ai-access.ts` |
| `services/api/src/ai-access/ai-access.decorator.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-self-assessment-ai-gate.ts` |
| `services/api/src/ai-access/ai-access.guard.ts` | `verify-ai-access.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-self-assessment-ai-gate.ts` |
| `services/api/src/ai-access/ai-access.module.ts` | `verify-ai-access.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-self-assessment-ai-gate.ts` |
| `services/api/src/ai-access/ai-access.service.ts` | `verify-admin-ai-access-ui.mjs`<br/>`verify-ai-access.ts`<br/>`verify-ai-availability-alignment.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-q22b-digital-human-endpoint.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-self-assessment-ai-gate.ts`<br/>`verify-self-assessment-append-file-scope.ts` |
| `services/api/src/ai/ai-log.service.ts` | `verify-advisor-qa-history-mask.ts`<br/>`verify-advisor-work.ts`<br/>`verify-ai-cost-coverage.ts`<br/>`verify-ai-cost-runtime.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-career-plan.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-fair-visit-review.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-ops-dashboard.ts`<br/>`verify-miniapp-review-backend.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/ai/ai-public-quota.service.ts` | `verify-ai-public-quota.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-parse-intent-runner.ts`<br/>`verify-resume-parse-quota-once.ts` |
| `services/api/src/ai/ai-request-guard.ts` | `verify-ai-public-quota.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-timeout-concurrency.ts` |
| `services/api/src/ai/ai-result.cleanup.task.ts` | `verify-ai-quota.ts`<br/>`verify-ai-usage-retention.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-job-ai-backend.ts` |
| `services/api/src/ai/ai.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-availability-alignment.ts`<br/>`verify-ai-cost-runtime.ts`<br/>`verify-ai-cost-ui-coverage.ts`<br/>`verify-ai-public-quota.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-assistant-provider-label.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-file-assets-trial-acceptance.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-job-ai-ops-dashboard.ts`<br/>`verify-multipart-field-nesting.ts`<br/>`verify-resume-diagnosis-context.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-template-fill.ts`<br/>`verify-resume-voice-generate.ts`<br/>`verify-throttle-dimension.ts` |
| `services/api/src/ai/ai.module.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-availability-alignment.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-fair-visit-plan.ts`<br/>`verify-governed-job-fit.ts`<br/>`verify-self-assessment-ai-gate.ts`<br/>`verify-trtc-ownership.ts` |
| `services/api/src/ai/ai.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-cost-coverage.ts`<br/>`verify-ai-persistence-consistency.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-result-ownership.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-assistant-provider-label.ts`<br/>`verify-file-assets-trial-acceptance.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-real-resume-diagnosis.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-adjust.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-optimize.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-resume-template-fill.ts`<br/>`verify-service-orders-charge.ts` |
| `services/api/src/ai/assistant-availability.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-availability-alignment.ts` |
| `services/api/src/ai/assistant-chat-availability.service.ts` | `verify-ai-availability-alignment.ts` |
| `services/api/src/ai/assistant-chat-availability.ts` | `verify-ai-availability-alignment.ts` |
| `services/api/src/ai/assistant-session-forget.controller.ts` | `verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget-logout-switch.ts`<br/>`verify-conversation-memory-forget.ts` |
| `services/api/src/ai/career-plan.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-career-plan.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-resume-ai-consent-wiring.ts` |
| `services/api/src/ai/dto/assistant-chat.dto.ts` | `verify-assistant-policy-context.ts`<br/>`verify-assistant-provider-label.ts`<br/>`verify-toolbox-ai-skill-intents.ts` |
| `services/api/src/ai/dto/assistant-sessions-forget.dto.ts` | `verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget-logout-switch.ts`<br/>`verify-conversation-memory-forget.ts` |
| `services/api/src/ai/dto/resume-generate.dto.ts` | `verify-resume-export-facts-contract.mjs`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-adjust.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-template-fill.ts` |
| `services/api/src/ai/dto/resume-parse.dto.ts` | `verify-guest-file-proof.ts`<br/>`verify-resume-diagnosis-context.ts` |
| `services/api/src/ai/dto/resume-voice.dto.ts` | `verify-resume-voice-generate.ts` |
| `services/api/src/ai/fair-visit-plan.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-fair-visit-plan.ts` |
| `services/api/src/ai/interfaces/ai-provider.interface.ts` | `verify-ai-contract-mirror.mjs`<br/>`verify-ai-cost-coverage.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-assistant-provider-label.ts`<br/>`verify-layout-mask-truncate.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-mask-before-truncate.ts`<br/>`verify-resume-diagnosis-context.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-adjust-consent.ts`<br/>`verify-resume-layout-adjust.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-parse-intent-runner.ts`<br/>`verify-resume-radical-fold.ts`<br/>`verify-resume-radical-font-fold.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-resume-template-fill.ts`<br/>`verify-toolbox-ai-skill-intents.ts` |
| `services/api/src/ai/job-fit.controller.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-governed-job-fit.ts`<br/>`verify-job-fit-governance.ts`<br/>`verify-job-fit-print.ts`<br/>`verify-job-fit.ts`<br/>`verify-kiosk-job-board-switch.ts` |
| `services/api/src/ai/kiosk-ai-capabilities.controller.ts` | `verify-ai-access.ts`<br/>`verify-kiosk-ai-capabilities.ts`<br/>`verify-throttle-dimension.ts` |
| `services/api/src/ai/kiosk-ai-capabilities.ts` | `verify-ai-availability-alignment.ts`<br/>`verify-kiosk-ai-capabilities.ts`<br/>`verify-q22b-digital-human-endpoint.ts` |
| `services/api/src/ai/llm/ai-config-audit.ts` | `verify-ai-contract-mirror.mjs` |
| `services/api/src/ai/llm/ai-config.controller.ts` | `verify-ai-config.ts`<br/>`verify-ai-endpoint-allowlist.ts` |
| `services/api/src/ai/llm/ai-prompt-safety.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/llm/assistant-channel.ts` | `verify-miniapp-review-backend.ts` |
| `services/api/src/ai/llm/assistant-policy-context.ts` | `verify-assistant-policy-context.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/ai/llm/deepseek-thinking.ts` | `verify-llm-thinking-off.ts` |
| `services/api/src/ai/llm/llm-base-url.ts` | `verify-ai-config.ts` |
| `services/api/src/ai/llm/llm-chat.service.ts` | `verify-ai-config.ts`<br/>`verify-ai-content-moderation.ts`<br/>`verify-ai-cost-coverage.ts`<br/>`verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-user-text-retention.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-device-fault.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-assistant-provider-label.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-conversation-epoch-ttl.ts`<br/>`verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget-logout-switch.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-toolbox-ai-skill-intents.ts` |
| `services/api/src/ai/llm/llm-config.service.ts` | `verify-ai-availability-alignment.ts`<br/>`verify-ai-config.ts`<br/>`verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-feature-keys.ts`<br/>`verify-ai-platform-degradation.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-kiosk-ai-capabilities.ts`<br/>`verify-llm-connectivity.ts`<br/>`verify-llm-thinking-off.ts`<br/>`verify-mask-outbound-harness.ts`<br/>`verify-print-param-suggestion.ts`<br/>`verify-q22b-digital-human-endpoint.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-trtc-ownership.ts`<br/>`verify-trtc-terminal-http.ts` |
| `services/api/src/ai/llm/llm-failure.ts` | `verify-ai-endpoint-allowlist.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-q22b-digital-human-endpoint.ts` |
| `services/api/src/ai/llm/llm-guard.ts` | `verify-ai-content-moderation.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-assistant-device-fault.ts`<br/>`verify-llm-guard.ts`<br/>`verify-trtc-llm-proxy.ts` |
| `services/api/src/ai/llm/llm-http.ts` | `verify-ai-content-moderation.ts`<br/>`verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-throttle-dimension.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-llm-timeout-concurrency.ts` |
| `services/api/src/ai/llm/llm-presets.ts` | `verify-llm-input-pii-mask.ts` |
| `services/api/src/ai/providers/claude.provider.stub.ts` | `verify-ai-cost-runtime.ts` |
| `services/api/src/ai/providers/llm.provider.ts` | `verify-ai-cost-coverage.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-real-resume-diagnosis.ts`<br/>`verify-resume-optimize.ts` |
| `services/api/src/ai/providers/local.provider.stub.ts` | `verify-ai-cost-runtime.ts` |
| `services/api/src/ai/providers/mock.provider.ts` | `verify-ai-cost-runtime.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-template-fill.ts`<br/>`verify-toolbox-ai-skill-intents.ts` |
| `services/api/src/ai/providers/openai.provider.stub.ts` | `verify-ai-cost-runtime.ts` |
| `services/api/src/ai/providers/qwen.provider.stub.ts` | `verify-ai-cost-runtime.ts` |
| `services/api/src/ai/providers/zhipu.provider.stub.ts` | `verify-ai-cost-runtime.ts` |
| `services/api/src/ai/quota/admin-ai-quota-limit.controller.ts` | `verify-ai-quota-admin.ts` |
| `services/api/src/ai/quota/ai-assistant-charge.ts` | `verify-ai-cost-coverage.ts` |
| `services/api/src/ai/quota/ai-quota-limit.service.ts` | `verify-ai-quota-admin.ts` |
| `services/api/src/ai/quota/ai-quota-run.ts` | `verify-ai-quota-coverage.ts`<br/>`verify-ai-quota.ts`<br/>`verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/quota/ai-quota.controller.ts` | `verify-ai-quota-api.ts` |
| `services/api/src/ai/quota/ai-quota.module.ts` | `verify-ai-quota-api.ts` |
| `services/api/src/ai/quota/ai-quota.policy.ts` | `verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-quota.ts`<br/>`verify-free-print-quota.ts` |
| `services/api/src/ai/quota/ai-quota.service.ts` | `verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-quota.ts` |
| `services/api/src/ai/quota/ai-quota.types.ts` | `verify-ai-contract-mirror.mjs`<br/>`verify-ai-quota-api.ts` |
| `services/api/src/ai/quota/ai-resume-charge-steps.ts` | `verify-service-orders.ts` |
| `services/api/src/ai/quota/ai-resume-charge.ts` | `verify-service-orders.ts` |
| `services/api/src/ai/redis-inflight-lock.ts` | `verify-resume-optimize.ts`<br/>`verify-service-orders-charge.ts` |
| `services/api/src/ai/resume-layout-adjust.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-resume-ai-consent-wiring.ts`<br/>`verify-resume-layout-adjust-consent.ts` |
| `services/api/src/ai/resume-parse-intent-runner.service.ts` | `verify-guest-file-proof.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-parse-intent-runner.ts` |
| `services/api/src/ai/resume-parse-intent.ts` | `verify-guest-file-proof.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-parse-intent-runner.ts`<br/>`verify-resume-parse-quota-once.ts`<br/>`verify-resume-parse-submission.ts` |
| `services/api/src/ai/resume-parse-submission.service.ts` | `verify-guest-file-proof.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-parse-intent-runner.ts`<br/>`verify-resume-parse-quota-once.ts`<br/>`verify-resume-parse-submission.ts` |
| `services/api/src/ai/resume-report-export.controller.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-access.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-report-export.ts` |
| `services/api/src/ai/resume/__tests__/self-assessment-consent-reconfirm.test.ts` | `verify-recruitment-hosting-gate-declares.ts` |
| `services/api/src/ai/resume/appended-self-assessment.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-assess-isolation.ts`<br/>`verify-compliance.ts`<br/>`verify-self-assessment-ai-gate.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-upload-sessions-member-file.ts` |
| `services/api/src/ai/resume/career-plan-degraded-pdf.service.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-career-plan.ts` |
| `services/api/src/ai/resume/career-plan-degraded.ts` | `verify-career-plan-degraded.ts` |
| `services/api/src/ai/resume/career-plan-pdf.service.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-aigc-pdf-metadata.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-career-plan.ts`<br/>`verify-cjk-font.ts` |
| `services/api/src/ai/resume/career-plan.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-down-fallbacks.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-cost-ui-coverage.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-career-plan.ts`<br/>`verify-compliance.ts`<br/>`verify-member-qa-records.ts`<br/>`verify-official-channels.ts`<br/>`verify-resume-ai-consent-wiring.ts` |
| `services/api/src/ai/resume/diagnosis-report-pdf.service.ts` | `verify-beijing-display-time.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-report-export.ts` |
| `services/api/src/ai/resume/fair-visit-plan-pdf.service.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-aigc-pdf-metadata.ts`<br/>`verify-cjk-font.ts`<br/>`verify-fair-visit-plan.ts`<br/>`verify-fair-visit-review.ts` |
| `services/api/src/ai/resume/fair-visit-plan.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-cost-ui-coverage.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-fair-visit-plan.ts`<br/>`verify-fair-visit-review.ts` |
| `services/api/src/ai/resume/job-fit-hosting.ts` | `verify-job-fit.ts`<br/>`verify-kiosk-job-board-switch.ts` |
| `services/api/src/ai/resume/job-fit-pdf.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-aigc-pdf-metadata.ts`<br/>`verify-cjk-font.ts`<br/>`verify-job-fit-print.ts`<br/>`verify-miniapp-review-backend.ts` |
| `services/api/src/ai/resume/job-fit.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-governed-job-fit.ts`<br/>`verify-job-ai-ops-dashboard.ts`<br/>`verify-job-fit-governance.ts`<br/>`verify-job-fit-print.ts`<br/>`verify-job-fit.ts`<br/>`verify-member-qa-records.ts` |
| `services/api/src/ai/resume/layout-adjust-digit-cover.ts` | `verify-layout-mask-truncate.ts`<br/>`verify-layout-outbound-realistic-extra.ts`<br/>`verify-resume-layout-adjust.ts` |
| `services/api/src/ai/resume/layout-adjust-mask.ts` | `verify-layout-mask-truncate.ts`<br/>`verify-layout-outbound-realistic-extra.ts`<br/>`verify-layout-outbound-realistic.ts`<br/>`verify-resume-layout-adjust.ts` |
| `services/api/src/ai/resume/llm-career-plan.service.ts` | `verify-ai-feature-keys.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-career-plan.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-mask-before-truncate.ts` |
| `services/api/src/ai/resume/llm-fair-visit-plan.service.ts` | `verify-ai-feature-keys.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-fair-visit-plan.ts`<br/>`verify-fair-visit-review.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-mask-before-truncate.ts` |
| `services/api/src/ai/resume/llm-job-fit.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-feature-keys.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-job-ai-ops-dashboard.ts`<br/>`verify-job-fit.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-mask-before-truncate.ts`<br/>`verify-miniapp-review-backend.ts` |
| `services/api/src/ai/resume/llm-resume-evidence.ts` | `verify-resume-diagnosis-context.ts` |
| `services/api/src/ai/resume/llm-resume-generate.service.ts` | `verify-ai-cost-coverage.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-real-resume-diagnosis.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-optimize.ts` |
| `services/api/src/ai/resume/llm-resume-optimize.service.ts` | `verify-ai-cost-coverage.ts`<br/>`verify-ai-feature-keys.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-layout-mask-truncate.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-mask-before-truncate.ts`<br/>`verify-real-resume-diagnosis.ts`<br/>`verify-resume-layout-adjust.ts`<br/>`verify-resume-optimize-live-gate.ts`<br/>`verify-resume-optimize.ts`<br/>`verify-resume-radical-fold.ts`<br/>`verify-resume-radical-font-fold.ts` |
| `services/api/src/ai/resume/llm-resume.service.ts` | `verify-ai-cost-coverage.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-mask-before-truncate.ts`<br/>`verify-real-resume-diagnosis.ts`<br/>`verify-resume-diagnosis-context.ts`<br/>`verify-resume-optimize.ts` |
| `services/api/src/ai/resume/llm-self-assessment.service.ts` | `verify-ai-cost-coverage.ts`<br/>`verify-ai-feature-keys.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-compliance.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-self-assessment-ai-gate.ts` |
| `services/api/src/ai/resume/ocr/baidu-ocr.provider.ts` | `verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-platform-degradation.ts`<br/>`verify-ai-throttle-dimension.ts`<br/>`verify-ocr-baidu-live.ts`<br/>`verify-ocr-baidu.ts`<br/>`verify-resume-extraction.ts` |
| `services/api/src/ai/resume/ocr/disabled-ocr.provider.ts` | `verify-ai-platform-degradation.ts`<br/>`verify-ocr-baidu-live.ts`<br/>`verify-ocr-baidu.ts`<br/>`verify-resume-extraction.ts` |
| `services/api/src/ai/resume/ocr/ocr.service.ts` | `verify-ai-platform-degradation.ts`<br/>`verify-materials-processing.ts`<br/>`verify-ocr-baidu-live.ts`<br/>`verify-ocr-baidu.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-resume-extraction.ts` |
| `services/api/src/ai/resume/ocr/pdf-page-renderer.ts` | `verify-ocr-baidu-live.ts`<br/>`verify-ocr-baidu.ts`<br/>`verify-pdf-cmap.ts`<br/>`verify-pdfjs-engine.ts` |
| `services/api/src/ai/resume/ocr/tencent-ocr.provider.stub.ts` | `verify-ai-platform-degradation.ts`<br/>`verify-ocr-baidu-live.ts`<br/>`verify-ocr-baidu.ts`<br/>`verify-resume-extraction.ts` |
| `services/api/src/ai/resume/resume-docx.service.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-template-fill.ts` |
| `services/api/src/ai/resume/resume-draft-source.service.ts` | `verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-resume-parse-intent-http.ts` |
| `services/api/src/ai/resume/resume-draft.store.ts` | `verify-member-data-retention.ts`<br/>`verify-resume-draft-versions.ts` |
| `services/api/src/ai/resume/resume-extraction.service.ts` | `verify-document-conversion.ts`<br/>`verify-fair-visit-review.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-ocr-baidu-live.ts`<br/>`verify-ocr-baidu.ts`<br/>`verify-pdfjs-engine.ts`<br/>`verify-resume-extraction.ts`<br/>`verify-resume-radical-fold.ts`<br/>`verify-resume-radical-font-fold.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/ai/resume/resume-fact-match.ts` | `verify-resume-draft-versions.ts`<br/>`verify-resume-radical-fold.ts` |
| `services/api/src/ai/resume/resume-pdf.service.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-aigc-pdf-metadata.ts`<br/>`verify-cjk-font.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-adjust.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-optimize.ts`<br/>`verify-resume-template-fill.ts` |
| `services/api/src/ai/resume/resume-structure.ts` | `verify-resume-optimize.ts` |
| `services/api/src/ai/resume/resume-text.service.ts` | `verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-template-fill.ts` |
| `services/api/src/ai/resume/resume-unlabeled-export.ts` | `verify-resume-export-label.ts` |
| `services/api/src/ai/resume/self-assessment-pdf.service.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-aigc-pdf-metadata.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-cjk-font.ts`<br/>`verify-compliance.ts`<br/>`verify-self-assessment-ai-gate.ts` |
| `services/api/src/ai/resume/self-assessment-questions.ts` | `verify-ai-quota-coverage.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-compliance.ts`<br/>`verify-self-assessment-ai-gate.ts`<br/>`verify-self-assessment-bank-sync.ts` |
| `services/api/src/ai/resume/self-assessment-scoring.ts` | `verify-self-assessment-ai-gate.ts`<br/>`verify-self-assessment.ts` |
| `services/api/src/ai/resume/self-assessment.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-cost-coverage.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-compliance.ts`<br/>`verify-self-assessment-ai-gate.ts`<br/>`verify-self-assessment-append-file-scope.ts` |
| `services/api/src/ai/resume/self-assessment.types.ts` | `verify-self-assessment-consent-source.mjs`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-compliance.ts`<br/>`verify-self-assessment-ai-gate.ts` |
| `services/api/src/ai/safety/ai-safety-lexicon.controller.ts` | `verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/safety/ai-safety-lexicon.service.ts` | `verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/safety/block-log.ts` | `verify-ai-safety-lexicon.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-trtc-llm-proxy.ts` |
| `services/api/src/ai/safety/content-blocked.ts` | `verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/safety/device-fault.ts` | `verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-device-fault.ts`<br/>`verify-trtc-llm-proxy.ts` |
| `services/api/src/ai/safety/lexicon.seed.json` | `verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/safety/matcher.ts` | `verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/safety/normalize.ts` | `verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/safety/policy-constraint.ts` | `verify-ai-safety-lexicon.ts`<br/>`verify-assistant-policy-context.ts` |
| `services/api/src/ai/safety/policy-explain-constraint.ts` | `verify-assistant-policy-context.ts` |
| `services/api/src/ai/safety/refusal.ts` | `verify-ai-safety-lexicon.ts` |
| `services/api/src/ai/self-assessment.controller.ts` | `verify-ai-access.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-compliance.ts`<br/>`verify-self-assessment-ai-gate.ts`<br/>`verify-self-assessment-append-file-scope.ts` |
| `services/api/src/ai/usage/admin-ai-usage.controller.ts` | `verify-admin-ai-usage-contract.mjs`<br/>`verify-ai-usage-budget.ts` |
| `services/api/src/ai/usage/ai-budget.service.ts` | `verify-admin-ai-usage-contract.mjs`<br/>`verify-admin-ops.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-mock-interview-consent.ts` |
| `services/api/src/ai/usage/ai-pricing.ts` | `verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts` |
| `services/api/src/ai/usage/ai-request-context.middleware.ts` | `verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts` |
| `services/api/src/ai/usage/ai-usage-context.ts` | `verify-ai-public-quota.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-quota.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-device-fault.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/ai/usage/ai-usage-meter.ts` | `verify-admin-ops.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-trtc-llm-proxy.ts` |
| `services/api/src/ai/usage/ai-usage-retention.ts` | `verify-ai-usage-retention.ts`<br/>`verify-member-data-request-contract.ts` |
| `services/api/src/ai/usage/ai-usage-summary.ts` | `verify-admin-ai-usage-contract.mjs`<br/>`verify-ai-usage-budget.ts` |
| `services/api/src/ai/usage/ai-usage.module.ts` | `verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts` |
| `services/api/src/app.module.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-access.ts`<br/>`verify-ai-platform-degradation.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-branding.ts`<br/>`verify-contract-review-http.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-file-assets-trial-acceptance.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-privacy.ts`<br/>`verify-job-application-track.ts`<br/>`verify-job-favorites-http.ts`<br/>`verify-job-materials.ts`<br/>`verify-license-state.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-member-auth.ts`<br/>`verify-member-qr-login.ts`<br/>`verify-member-restore.ts`<br/>`verify-member-step-up.ts`<br/>`verify-resume-ai-consent-wiring.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-trtc-ownership.ts`<br/>`verify-upload-sessions-http.ts` |
| `services/api/src/asr/asr.service.ts` | `verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-throttle-dimension.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-voice-generate.ts` |
| `services/api/src/asr/wav-duration.ts` | `verify-ai-cost-runtime.ts` |
| `services/api/src/assistant/daily-brief.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-community-daily-brief.ts` |
| `services/api/src/assistant/daily-brief.service.ts` | `verify-ai-quota-coverage.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-community-daily-brief.ts`<br/>`verify-policy-scope.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/audit/audit.module.ts` | `verify-contract-review-http.ts`<br/>`verify-internal-accounts.ts` |
| `services/api/src/audit/audit.service.ts` | `verify-activity-logs.ts`<br/>`verify-admin-billing.ts`<br/>`verify-admin-fairs.ts`<br/>`verify-admin-ops.ts`<br/>`verify-admin-orders-refund.ts`<br/>`verify-admin-orgs.ts`<br/>`verify-admin-pending-dispose.ts`<br/>`verify-admin-phone-transfer.ts`<br/>`verify-admin-print-outcome.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-admin-users.ts`<br/>`verify-advisor-qa-history-mask.ts`<br/>`verify-advisor-work.ts`<br/>`verify-ai-config.ts`<br/>`verify-ai-quota-admin.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-quota.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-api20-manual-refund.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-audit-logs.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-benefit-activities.ts`<br/>`verify-benefit-redemption.ts`<br/>`verify-branding.ts`<br/>`verify-bulk-publish.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-career-plan.ts`<br/>`verify-change-password.ts`<br/>`verify-companies.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-copy-quota.ts`<br/>`verify-cos-files.ts`<br/>`verify-demo-company-unpublish.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-document-page-count.ts`<br/>`verify-external-video-e2e.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-fair-visit-review.ts`<br/>`verify-feedback-notifications.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-file-admin-delete-audit-postgres.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-first-order-http.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-internal-accounts-postgres.ts`<br/>`verify-internal-accounts.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-invoice-http.ts`<br/>`verify-invoice-real-db.ts`<br/>`verify-job-application-track.ts`<br/>`verify-job-fit.ts`<br/>`verify-job-materials.ts`<br/>`verify-job-review.ts`<br/>`verify-job-sync.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-kiosk-upload-print-contract.ts`<br/>`verify-materials-processing.ts`<br/>`verify-member-benefits-admin.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-request-contract.ts`<br/>`verify-member-data-request-truth.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-member-qa-records.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-official-channels.ts`<br/>`verify-order.ts`<br/>`verify-org-device-alert.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-email-login-alias.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-partner-smart-campus.ts`<br/>`verify-partner-source-capabilities.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pg-lock-timeout-postgres.ts`<br/>`verify-pg-serialization-conflict-postgres.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-policies.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-policy-eligibility-authoring.ts`<br/>`verify-policy-eligibility.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-publish-gates.ts`<br/>`verify-policy-scope.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-queue-timeout.ts`<br/>`verify-print-retry-lock-postgres.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-publish-expiry-completeness.ts`<br/>`verify-recruitment-content-http.ts`<br/>`verify-recruitment-emergency-scope.ts`<br/>`verify-recruitment-hosting-default-off.ts`<br/>`verify-redemption-audit.ts`<br/>`verify-refund-convergence.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-optimize.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-resume-template-fill.ts`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-scan-device-b4.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-scan-return-documents.ts`<br/>`verify-scan-tasks.ts`<br/>`verify-screensaver-content.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-support-contact.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-public-reset.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-credentials.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-provisioning.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/audit/audit.types.ts` | `verify-console-plain-copy.mjs`<br/>`verify-assess-isolation.ts`<br/>`verify-change-password.ts`<br/>`verify-partner-contact-phone-registration.ts` |
| `services/api/src/auth/admin-initial-phone-bind.service.ts` | `verify-admin-phone-transfer.ts`<br/>`verify-internal-auth-phone.ts` |
| `services/api/src/auth/admin-phone-transfer.service.ts` | `verify-admin-phone-transfer.ts` |
| `services/api/src/auth/admin-registered-phone-reset.ts` | `verify-partner-contact-phone-registration.ts` |
| `services/api/src/auth/auth.controller.ts` | `verify-change-password.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-partner-account-action-schema.ts` |
| `services/api/src/auth/auth.module.ts` | `verify-internal-auth-phone.ts`<br/>`verify-sms-budget.ts` |
| `services/api/src/auth/auth.service.ts` | `verify-admin-login-hardening.ts`<br/>`verify-admin-orgs.ts`<br/>`verify-change-password.ts`<br/>`verify-first-admin-bootstrap.ts`<br/>`verify-internal-accounts.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-partner-account-action-schema.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-partner-email-login-alias.ts` |
| `services/api/src/auth/dto/internal-auth.dto.ts` | `verify-change-password.ts`<br/>`verify-internal-auth-phone.ts` |
| `services/api/src/auth/first-admin-bootstrap.ts` | `verify-admin-login-hardening.ts`<br/>`verify-first-admin-bootstrap-postgres.ts`<br/>`verify-first-admin-bootstrap.ts`<br/>`verify-pg-serialization-conflict.ts` |
| `services/api/src/auth/initial-phone-bind.service.ts` | `verify-internal-auth-phone.ts`<br/>`verify-partner-account-action-schema.ts` |
| `services/api/src/auth/internal-auth-verify-target.ts` | `verify-admin-phone-transfer.ts`<br/>`verify-internal-auth-phone-target-guard.ts`<br/>`verify-internal-auth-phone.ts` |
| `services/api/src/auth/internal-otp.service.ts` | `verify-admin-login-hardening.ts`<br/>`verify-admin-phone-transfer.ts`<br/>`verify-change-password.ts`<br/>`verify-internal-accounts-postgres.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-partner-account-action-otp.ts`<br/>`verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-sms-budget.ts` |
| `services/api/src/auth/internal-otp.types.ts` | `verify-partner-account-action-otp.ts` |
| `services/api/src/auth/partner-account-action-ticket.ts` | `verify-partner-account-action.ts` |
| `services/api/src/auth/partner-account-action.service.ts` | `verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts` |
| `services/api/src/auth/partner-phone-rebind.service.ts` | `verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-pg-serialization-conflict.ts` |
| `services/api/src/auth/password-login-attempts.ts` | `verify-internal-login-real-redis.ts` |
| `services/api/src/auth/password-proof-state.ts` | `verify-admin-phone-transfer.ts`<br/>`verify-admin-session-revocation.ts`<br/>`verify-internal-login-real-redis.ts`<br/>`verify-partner-contact-phone-registration.ts` |
| `services/api/src/benefit-activities/admin-benefit-activities.controller.ts` | `verify-benefit-activities.ts` |
| `services/api/src/benefit-activities/benefit-activities.controller.ts` | `verify-benefit-activities.ts` |
| `services/api/src/benefit-activities/benefit-activities.service.ts` | `verify-benefit-activities.ts` |
| `services/api/src/benefit-redemption/benefit-redemption.service.ts` | `verify-ai-quota.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-benefit-redemption.ts`<br/>`verify-payment-flow.ts`<br/>`verify-redemption-audit.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-parse-intent-http.ts` |
| `services/api/src/benefit-redemption/resume-export-gate.service.ts` | `verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts` |
| `services/api/src/branding/brand-logo-image.ts` | `verify-brand-logo-image.ts` |
| `services/api/src/branding/brand-logo.service.ts` | `verify-branding.ts` |
| `services/api/src/branding/branding.admin.controller.ts` | `verify-branding.ts`<br/>`verify-multipart-field-nesting.ts` |
| `services/api/src/branding/branding.module.ts` | `verify-branding.ts` |
| `services/api/src/branding/branding.public.controller.ts` | `verify-branding.ts` |
| `services/api/src/branding/branding.service.ts` | `verify-branding.ts` |
| `services/api/src/branding/branding.types.ts` | `verify-brand-logo-image.ts`<br/>`verify-branding.ts` |
| `services/api/src/branding/kiosk-profile-throttle.ts` | `verify-branding.ts` |
| `services/api/src/branding/kiosk-profile.service.ts` | `verify-branding.ts` |
| `services/api/src/bulk-publish/bulk-publish-expiry.ts` | `verify-beijing-display-time.ts` |
| `services/api/src/bulk-publish/bulk-publish.service.ts` | `verify-bulk-publish.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-publish-expiry-completeness.ts` |
| `services/api/src/common/auth/admin-ip-allowlist.ts` | `verify-admin-login-hardening.ts` |
| `services/api/src/common/auth/internal-session-revocation.ts` | `verify-admin-session-revocation.ts` |
| `services/api/src/common/auth/optional-end-user.ts` | `verify-conversation-memory-forget.ts`<br/>`verify-member-account-status.ts`<br/>`verify-member-auth.ts` |
| `services/api/src/common/auth/optional-internal-user.ts` | `verify-admin-login-hardening.ts` |
| `services/api/src/common/beijing-display-time.ts` | `verify-beijing-display-time.ts`<br/>`verify-policy-expiry.ts` |
| `services/api/src/common/boot/ai-platform-degradation.ts` | `verify-ai-platform-degradation.ts` |
| `services/api/src/common/boot/boot-readiness.ts` | `verify-ai-platform-degradation.ts`<br/>`verify-redis-degradation-truth.ts` |
| `services/api/src/common/client-ip.ts` | `verify-trust-proxy.ts` |
| `services/api/src/common/constants/internal-session.constants.ts` | `verify-file-internal-auth.ts` |
| `services/api/src/common/content-trust-cache-keys.ts` | `verify-policy-scope.ts` |
| `services/api/src/common/content-trust.ts` | `verify-content-trust-publish-gate.ts`<br/>`verify-policy-publish-gates.ts` |
| `services/api/src/common/conversation-epoch.ts` | `verify-conversation-epoch-ttl.ts`<br/>`verify-conversation-memory-forget-inflight.ts` |
| `services/api/src/common/conversation-memory-bridge.ts` | `verify-conversation-memory-forget.ts` |
| `services/api/src/common/conversation-memory.module.ts` | `verify-conversation-memory-forget.ts` |
| `services/api/src/common/crypto/email-identity.ts` | `verify-partner-email-login-alias.ts` |
| `services/api/src/common/crypto/phone-identity.ts` | `verify-admin-login-hardening.ts`<br/>`verify-admin-phone-transfer.ts`<br/>`verify-admin-users.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-quota.ts`<br/>`verify-benefit-activities.ts`<br/>`verify-feedback-notifications.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-internal-accounts.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-kiosk-anonymous-feedback.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-member-auth-races.ts`<br/>`verify-member-auth.ts`<br/>`verify-member-benefits-admin.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-qr-login.ts`<br/>`verify-member-restore.ts`<br/>`verify-member-step-up.ts`<br/>`verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-sms-budget.ts`<br/>`verify-sms-egress-limits.ts` |
| `services/api/src/common/crypto/secret-cipher.ts` | `verify-content-pipeline-e2e.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-llm-thinking-live-gate.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-org-device-alert.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-partner-source-capabilities.ts`<br/>`verify-recruitment-emergency-scope.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/common/crypto/webhook-secret-strength.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-partner-source-capabilities.ts` |
| `services/api/src/common/decorators/current-user.decorator.ts` | `verify-admin-fairs.ts`<br/>`verify-admin-orgs.ts`<br/>`verify-admin-users.ts`<br/>`verify-ai-config.ts`<br/>`verify-benefit-activities.ts`<br/>`verify-bulk-publish.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-feedback-notifications.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-job-review.ts`<br/>`verify-job-sync.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-legal-doc-version.ts`<br/>`verify-member-benefits-admin.ts`<br/>`verify-member-data-export-files.ts`<br/>`verify-official-channels.ts`<br/>`verify-org-device-alert.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-email-login-alias.ts`<br/>`verify-partner-excel-import.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-partner-source-capabilities.ts`<br/>`verify-policies.ts`<br/>`verify-policy-eligibility-authoring.ts`<br/>`verify-policy-eligibility.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-publish-gates.ts`<br/>`verify-publish-expiry-completeness.ts`<br/>`verify-recruitment-emergency-scope.ts` |
| `services/api/src/common/decorators/roles.decorator.ts` | `verify-admin-users.ts`<br/>`verify-ai-access.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-benefit-activities.ts`<br/>`verify-branding.ts`<br/>`verify-change-password.ts`<br/>`verify-feedback-notifications.ts`<br/>`verify-legal-doc-version.ts`<br/>`verify-license-state.ts`<br/>`verify-member-benefits-admin.ts` |
| `services/api/src/common/filters/http-exception.filter.ts` | `verify-admin-fulfillment-lists.ts`<br/>`verify-admin-ops.ts`<br/>`verify-ai-access.ts`<br/>`verify-ai-platform-degradation.ts`<br/>`verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-contract-review-http.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-error-observability.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-http-exception-filter.ts`<br/>`verify-internal-accounts.ts`<br/>`verify-invoice-http.ts`<br/>`verify-job-favorites-http.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-member-auth.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-qr-login.ts`<br/>`verify-member-restore.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-member-step-up.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-pg-lock-timeout-postgres.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-print-jobs.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-recruitment-content-http.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-support-contact.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-trtc-terminal-http.ts`<br/>`verify-upload-sessions-http.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/src/common/guards/end-user-auth.guard.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-benefit-activities.ts`<br/>`verify-community-daily-brief.ts`<br/>`verify-content-pipeline-e2e.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-feedback-notifications.ts`<br/>`verify-file-internal-auth.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-invoice-http.ts`<br/>`verify-job-favorites-http.ts`<br/>`verify-kiosk-anonymous-feedback.ts`<br/>`verify-member-account-status.ts`<br/>`verify-member-assets.ts`<br/>`verify-member-auth.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-favorites-benefits.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-orders.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-upload-sessions-http.ts`<br/>`verify-upload-sessions-member-file.ts` |
| `services/api/src/common/guards/jwt-auth.guard.ts` | `verify-admin-fulfillment-lists.ts`<br/>`verify-admin-login-hardening.ts`<br/>`verify-admin-ops.ts`<br/>`verify-admin-phone-transfer.ts`<br/>`verify-admin-users.ts`<br/>`verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-benefit-activities.ts`<br/>`verify-branding.ts`<br/>`verify-change-password.ts`<br/>`verify-feedback-notifications.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-member-auth.ts`<br/>`verify-member-benefits-admin.ts`<br/>`verify-member-closure.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-recruitment-content-http.ts`<br/>`verify-redis-degradation-truth.ts`<br/>`verify-support-contact.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-home-free-badge.ts` |
| `services/api/src/common/guards/member-closure-receipt.guard.ts` | `verify-member-account-status.ts` |
| `services/api/src/common/guards/optional-end-user-auth.guard.ts` | `verify-benefit-activities.ts`<br/>`verify-member-account-status.ts`<br/>`verify-member-auth.ts` |
| `services/api/src/common/guards/roles.guard.ts` | `verify-admin-fulfillment-lists.ts`<br/>`verify-admin-ops.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-admin-users.ts`<br/>`verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-benefit-activities.ts`<br/>`verify-branding.ts`<br/>`verify-feedback-notifications.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-legal-doc-version.ts`<br/>`verify-member-benefits-admin.ts`<br/>`verify-member-closure.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-official-channels.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-recruitment-content-http.ts`<br/>`verify-support-contact.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-home-free-badge.ts` |
| `services/api/src/common/health.controller.ts` | `verify-ai-access.ts`<br/>`verify-cjk-font.ts` |
| `services/api/src/common/jwt-verifier.module.ts` | `verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-production-runtime-gates.ts`<br/>`verify-upload-sessions-http.ts`<br/>`verify-upload-sessions-member-file.ts` |
| `services/api/src/common/middleware/request-id.middleware.ts` | `verify-error-observability.ts`<br/>`verify-internal-accounts.ts` |
| `services/api/src/common/outbound/ai-endpoint-allowlist.ts` | `verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-usage-budget.ts` |
| `services/api/src/common/pdf/aigc-label.ts` | `verify-ai-platform-degradation.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-production-runtime-gates.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-self-assessment-ai-gate.ts` |
| `services/api/src/common/pdf/aigc-pdf-metadata.ts` | `verify-aigc-pdf-metadata.ts` |
| `services/api/src/common/pdf/cjk-font.ts` | `verify-cjk-font.ts` |
| `services/api/src/common/pdf/cjk-radical-font-fold.ts` | `verify-resume-radical-font-fold.ts` |
| `services/api/src/common/pdf/pdfjs-document.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-mock-interview.ts`<br/>`verify-pdf-cmap.ts`<br/>`verify-pdfjs-engine.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-layout-adjust.ts`<br/>`verify-resume-radical-font-fold.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-self-assessment-ai-gate.ts` |
| `services/api/src/common/pickup-code.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-free-print-quota.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-package-order-idempotency.ts` |
| `services/api/src/common/pii/llm-input-mask.ts` | `verify-advisor-qa-history-mask.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-layout-mask-truncate.ts`<br/>`verify-llm-input-pii-mask.ts` |
| `services/api/src/common/pii/mask-placeholder.ts` | `verify-layout-mask-truncate.ts`<br/>`verify-layout-outbound-realistic-extra.ts` |
| `services/api/src/common/pii/pii-masker.ts` | `verify-llm-input-pii-mask.ts` |
| `services/api/src/common/prisma/postgres-busy.ts` | `verify-pg-lock-timeout-postgres.ts` |
| `services/api/src/common/prisma/serialization-conflict.ts` | `verify-pg-serialization-conflict.ts` |
| `services/api/src/common/privacy/client-declaration.ts` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-miniapp-review-backend.ts` |
| `services/api/src/common/process/background-task.ts` | `verify-background-task-safety.ts` |
| `services/api/src/common/recruitment-capability.ts` | `verify-recruitment-capability-gate.ts` |
| `services/api/src/common/redis/member-data-export-redis.service.ts` | `verify-member-closure.ts`<br/>`verify-member-data-export-download.ts` |
| `services/api/src/common/redis/partner-account-action-redis.service.ts` | `verify-internal-accounts-postgres.ts`<br/>`verify-internal-accounts.ts`<br/>`verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action-redis.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts` |
| `services/api/src/common/redis/redis-client-options.ts` | `verify-redis-degradation-truth.ts` |
| `services/api/src/common/redis/redis-degradation.ts` | `verify-admin-login-hardening.ts`<br/>`verify-admin-orgs.ts`<br/>`verify-branding.ts`<br/>`verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-file-internal-auth.ts`<br/>`verify-member-print-orders.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-policy-scope.ts`<br/>`verify-redis-degradation-truth.ts`<br/>`verify-sms-budget.ts` |
| `services/api/src/common/redis/redis.module.ts` | `verify-internal-accounts.ts` |
| `services/api/src/common/redis/redis.service.ts` | `verify-activity-logs.ts`<br/>`verify-admin-fulfillment-lists.ts`<br/>`verify-admin-ops.ts`<br/>`verify-admin-phone-transfer.ts`<br/>`verify-admin-printer-output.ts`<br/>`verify-ai-public-quota.ts`<br/>`verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-alert-push.cjs`<br/>`verify-backend-p0-http.ts`<br/>`verify-branding.ts`<br/>`verify-change-password.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-copy-quota.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-internal-accounts-postgres.ts`<br/>`verify-internal-accounts.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-invoice-http.ts`<br/>`verify-kiosk-upload-print-contract.ts`<br/>`verify-license-runtime.ts`<br/>`verify-member-auth-races.ts`<br/>`verify-member-auth.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-member-qr-login.ts`<br/>`verify-member-restore.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-member-step-up.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-org-device-alert.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-pg-serialization-conflict-postgres.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-scope.ts`<br/>`verify-print-jobs.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-recruitment-content-http.ts`<br/>`verify-recruitment-hosting-default-off.ts`<br/>`verify-redis-degradation-truth.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-parse-quota-once.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-orders-concurrency.ts`<br/>`verify-service-orders-settle.ts`<br/>`verify-sms-budget.ts`<br/>`verify-support-contact.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-trtc-ownership.ts`<br/>`verify-trtc-terminal-http.ts`<br/>`verify-upload-scene.ts`<br/>`verify-upload-sessions-faults.ts`<br/>`verify-upload-sessions-member-file.ts` |
| `services/api/src/common/text/cjk-radical-fold.ts` | `verify-resume-radical-fold.ts`<br/>`verify-resume-radical-font-fold.ts` |
| `services/api/src/common/throttler/terminal-throttle.ts` | `verify-ai-throttle-dimension.ts`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-branding.ts`<br/>`verify-kiosk-session.ts`<br/>`verify-partner-source-capabilities.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-provisioning.ts`<br/>`verify-throttle-dimension.ts` |
| `services/api/src/community/community.controller.ts` | `verify-community-daily-brief.ts` |
| `services/api/src/community/community.module.ts` | `verify-policy-scope.ts` |
| `services/api/src/community/community.service.ts` | `verify-community-daily-brief.ts`<br/>`verify-policies.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/companies/companies.controller.ts` | `verify-companies.ts`<br/>`verify-kiosk-job-board-switch.ts` |
| `services/api/src/companies/companies.service.ts` | `verify-companies.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-job-validity-expiry.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/companies/companies.types.ts` | `verify-companies.ts` |
| `services/api/src/config/ai-platform-config.ts` | `verify-ai-platform-degradation.ts` |
| `services/api/src/config/body-parsers.ts` | `verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/config/production-runtime-gates.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-deploy-gates-in-sync.mjs`<br/>`verify-deploy-rollback.mjs`<br/>`verify-cjk-font.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-operator-credential-type.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-payment-flow.ts`<br/>`verify-print-rollout-config.ts`<br/>`verify-production-real-services.ts`<br/>`verify-production-runtime-gates.ts` |
| `services/api/src/config/trust-proxy.ts` | `verify-trust-proxy.ts` |
| `services/api/src/console-screen/console-screen.fleet.ts` | `verify-queue-dispatch-printer-status.ts` |
| `services/api/src/content/content-signing.ts` | `verify-ad-asset-range.ts`<br/>`verify-screensaver-content.ts` |
| `services/api/src/content/content.controller.ts` | `verify-ad-asset-range.ts`<br/>`verify-multipart-field-nesting.ts` |
| `services/api/src/content/content.service.ts` | `verify-console-batch7-copy.mjs`<br/>`verify-ad-asset-range.ts`<br/>`verify-external-video-e2e.ts`<br/>`verify-screensaver-content.ts` |
| `services/api/src/content/dto/create-external-video.dto.ts` | `verify-console-batch7-copy.mjs` |
| `services/api/src/content/dto/save-config.dto.ts` | `verify-console-batch7-copy.mjs` |
| `services/api/src/content/dto/update-ad-asset.dto.ts` | `verify-console-batch7-copy.mjs` |
| `services/api/src/content/dto/upload-ad-asset.dto.ts` | `verify-console-batch7-copy.mjs` |
| `services/api/src/content/external-video-url.ts` | `verify-external-video.ts` |
| `services/api/src/content/media-validation.ts` | `verify-console-batch7-copy.mjs` |
| `services/api/src/contract-review/__tests__/contract-review-http-controller.test.ts` | `verify-ai-throttle-dimension.ts` |
| `services/api/src/contract-review/contract-review-error-log.ts` | `verify-contract-review-timeout.ts` |
| `services/api/src/contract-review/contract-review-extraction.service.ts` | `verify-ai-quota-coverage.ts`<br/>`verify-pdfjs-engine.ts` |
| `services/api/src/contract-review/contract-review-failure-reason.ts` | `verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-contract-review-timeout.ts`<br/>`verify-llm-account-unavailable.ts` |
| `services/api/src/contract-review/contract-review-http.module.ts` | `verify-contract-review-http.ts` |
| `services/api/src/contract-review/contract-review-lifecycle.service.ts` | `verify-ai-quota-coverage.ts` |
| `services/api/src/contract-review/contract-review-orchestrator.service.ts` | `verify-ai-cost-coverage.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-llm-input-pii-mask.ts` |
| `services/api/src/contract-review/contract-review-pii-masker.ts` | `verify-llm-input-pii-mask.ts` |
| `services/api/src/contract-review/contract-review-provider.service.ts` | `verify-ai-cost-coverage.ts`<br/>`verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-throttle-dimension.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-contract-review-timeout.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-llm-thinking-off.ts` |
| `services/api/src/contract-review/contract-review-report-pdf.service.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-aigc-pdf-metadata.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-cjk-font.ts` |
| `services/api/src/contract-review/contract-review-task-view.mapper.ts` | `verify-contract-review-timeout.ts` |
| `services/api/src/contract-review/contract-review-timing.ts` | `verify-ai-quota.ts`<br/>`verify-contract-review-timeout.ts` |
| `services/api/src/contract-review/contract-review.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts` |
| `services/api/src/contract-review/contract-review.queue.ts` | `verify-contract-review-http.ts` |
| `services/api/src/contract-review/contract-review.types.ts` | `verify-contract-review-http.ts`<br/>`verify-contract-review-timeout.ts` |
| `services/api/src/contract-review/dto/contract-review.dto.ts` | `verify-contract-review-http.ts` |
| `services/api/src/copy-jobs/copy-agent.controller.ts` | `verify-copy-c1b.ts` |
| `services/api/src/copy-jobs/copy-agent.service.ts` | `verify-copy-c1b.ts`<br/>`verify-copy-quota.ts` |
| `services/api/src/copy-jobs/copy-job-store.service.ts` | `verify-copy-c1b.ts`<br/>`verify-copy-quota.ts` |
| `services/api/src/copy-jobs/copy-job.policy.ts` | `verify-copy-c1b.ts` |
| `services/api/src/copy-jobs/copy-job.types.ts` | `verify-copy-c1a.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-copy-quota.ts` |
| `services/api/src/copy-jobs/copy-jobs.controller.ts` | `verify-copy-c1b.ts` |
| `services/api/src/copy-jobs/copy-jobs.service.ts` | `verify-copy-c1b.ts`<br/>`verify-copy-quota.ts` |
| `services/api/src/device-fleet/device-fleet.controller.ts` | `verify-device-fleet-overview.ts` |
| `services/api/src/device-fleet/device-fleet.projection.ts` | `verify-device-fleet-overview.ts` |
| `services/api/src/device-fleet/device-fleet.service.ts` | `verify-device-fleet-overview.ts` |
| `services/api/src/device-fleet/device-fleet.types.ts` | `verify-device-fleet-overview.ts` |
| `services/api/src/document-conversion/concurrency-limiter.ts` | `verify-conversion-queue-bound.mjs` |
| `services/api/src/document-conversion/document-conversion-capability-state.ts` | `verify-document-conversion.ts` |
| `services/api/src/document-conversion/document-conversion.controller.ts` | `verify-document-conversion.ts` |
| `services/api/src/document-conversion/document-conversion.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-conversion-queue-bound.mjs`<br/>`verify-derivation-kind.ts`<br/>`verify-document-conversion.ts` |
| `services/api/src/document-conversion/document-conversion.types.ts` | `verify-conversion-queue-bound.mjs`<br/>`verify-document-conversion.ts` |
| `services/api/src/files/admin-required-audit.ts` | `verify-file-admin-delete-audit.ts` |
| `services/api/src/files/collect-raw-upload-body.ts` | `verify-file-internal-auth.ts` |
| `services/api/src/files/content-sniff.ts` | `verify-cos-files.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/src/files/dto/create-upload-intent.dto.ts` | `verify-policy-checklist.ts` |
| `services/api/src/files/dto/kiosk-upload-options.dto.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-print-sign.ts` |
| `services/api/src/files/dto/upload-options.dto.ts` | `verify-policy-checklist.ts` |
| `services/api/src/files/file-access-proof.ts` | `verify-guest-file-proof.ts` |
| `services/api/src/files/file-content-integrity.ts` | `verify-pickup-claim-error-coverage.mjs` |
| `services/api/src/files/file-page-count.util.ts` | `verify-document-page-count.ts`<br/>`verify-file-display-truth.ts`<br/>`verify-pdfjs-engine.ts`<br/>`verify-print-sign.ts`<br/>`verify-scan-device-idscan.ts` |
| `services/api/src/files/file-validation.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-copy-c1b.ts`<br/>`verify-cos-storage.ts`<br/>`verify-document-conversion.ts`<br/>`verify-file-display-truth.ts`<br/>`verify-file-internal-auth.ts`<br/>`verify-member-data-export-files.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-upload-sessions-signature.ts` |
| `services/api/src/files/file.types.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-file-retention-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-guest-file-proof.ts`<br/>`verify-kiosk-upload-print-contract.ts`<br/>`verify-member-data-export-files.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions-signature.ts` |
| `services/api/src/files/files.cleanup.task.ts` | `verify-file-assets-trial-acceptance.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/src/files/files.controller.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-file-admin-delete-audit-postgres.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-file-assets-trial-acceptance.ts`<br/>`verify-file-internal-auth.ts`<br/>`verify-kiosk-upload-print-contract.ts`<br/>`verify-member-data-export-files.ts`<br/>`verify-multipart-field-nesting.ts`<br/>`verify-print-jobs.ts` |
| `services/api/src/files/files.module.ts` | `verify-file-assets-trial-acceptance.ts` |
| `services/api/src/files/files.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-admin-fairs.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-cos-files.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-document-page-count.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-visit-review.ts`<br/>`verify-file-admin-delete-audit-postgres.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-file-assets-trial-acceptance.ts`<br/>`verify-file-cleanup-cas-ledger.ts`<br/>`verify-file-delete-consistency.ts`<br/>`verify-file-internal-auth.ts`<br/>`verify-file-lifecycle-summary.ts`<br/>`verify-file-retention.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-job-materials.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-kiosk-upload-print-contract.ts`<br/>`verify-materials-processing.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-export-files.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-policy-scope.ts`<br/>`verify-print-jobs.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-recruitment-content-http.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-optimize.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-resume-template-fill.ts`<br/>`verify-scan-device-b4.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-scan-return-documents.ts`<br/>`verify-scan-tasks.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-upload-sessions-faults.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/src/files/lifecycle-summary.ts` | `verify-file-lifecycle-summary.ts` |
| `services/api/src/files/member-data-export-file.service.ts` | `verify-member-data-export-files.ts` |
| `services/api/src/files/retention-policy.ts` | `verify-file-retention-ui.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-document-conversion.ts`<br/>`verify-file-retention.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-print-conversion.ts`<br/>`verify-print-sign.ts`<br/>`verify-resume-generate.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions-signature.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/src/files/signing.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-admin-fairs.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-document-conversion.ts`<br/>`verify-file-internal-auth.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-kiosk-upload-print-contract.ts`<br/>`verify-materials-processing.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pii-manual-confirm.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-print-conversion.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-reliability-http.ts`<br/>`verify-print-retry-lock-postgres.ts`<br/>`verify-print-sign.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-self-assessment-ai-gate.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-upload-sessions-signature.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/first-order/first-order-report-metrics.ts` | `verify-first-order-http.ts` |
| `services/api/src/invoices/admin-invoice.service.ts` | `verify-invoice-http.ts`<br/>`verify-invoice-real-db.ts`<br/>`verify-member-service-orders.ts` |
| `services/api/src/invoices/invoice-member-list.ts` | `verify-invoice-real-db.ts` |
| `services/api/src/invoices/invoice-requests.service.ts` | `verify-invoice-http.ts`<br/>`verify-invoice-real-db.ts`<br/>`verify-member-service-orders.ts` |
| `services/api/src/invoices/invoice-sessions.service.ts` | `verify-invoice-http.ts`<br/>`verify-member-service-orders.ts` |
| `services/api/src/invoices/kiosk-invoice-sessions.controller.ts` | `verify-invoice-http.ts`<br/>`verify-member-service-orders.ts` |
| `services/api/src/invoices/member-invoice.controller.ts` | `verify-invoice-http.ts`<br/>`verify-member-service-orders.ts` |
| `services/api/src/job-ai/governed-job-fit.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-governed-job-fit.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-privacy.ts` |
| `services/api/src/job-ai/job-ai-llm.service.ts` | `verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-feature-keys.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-llm-thinking-off.ts`<br/>`verify-mask-before-truncate.ts` |
| `services/api/src/job-ai/job-ai-quota.service.ts` | `verify-ai-quota-coverage.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-privacy.ts` |
| `services/api/src/job-ai/job-ai.controller.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-governed-job-fit.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-privacy.ts`<br/>`verify-kiosk-job-board-switch.ts` |
| `services/api/src/job-ai/job-ai.module.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-governed-job-fit.ts`<br/>`verify-job-ai-backend.ts` |
| `services/api/src/job-ai/job-ai.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-ops-dashboard.ts`<br/>`verify-job-ai-privacy.ts`<br/>`verify-job-validity-expiry.ts` |
| `services/api/src/job-ai/job-context.service.ts` | `verify-ai-quota-coverage.ts`<br/>`verify-job-ai-backend.ts` |
| `services/api/src/job-ai/job-quality.service.ts` | `verify-admin-fairs.ts`<br/>`verify-ai-throttle-dimension.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-job-ai-ops-dashboard.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-review.ts`<br/>`verify-job-sync.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-partner-source-capabilities.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/job-ai/partner-quality-summary.ts` | `verify-job-ai-ops-dashboard.ts` |
| `services/api/src/job-applications/dto/create-job-application.dto.ts` | `verify-job-application-track.ts` |
| `services/api/src/job-applications/dto/update-job-application.dto.ts` | `verify-job-application-track.ts` |
| `services/api/src/job-applications/job-application.types.ts` | `verify-job-application-track.ts` |
| `services/api/src/job-applications/job-applications.controller.ts` | `verify-job-application-track.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/job-applications/job-applications.module.ts` | `verify-job-application-track.ts` |
| `services/api/src/job-applications/job-applications.service.ts` | `verify-job-application-track.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/job-materials/job-material-pdf.service.ts` | `verify-cjk-font.ts`<br/>`verify-job-materials.ts` |
| `services/api/src/job-materials/job-material-templates.ts` | `verify-resume-template-fill.ts` |
| `services/api/src/job-materials/job-materials.controller.ts` | `verify-ai-access.ts`<br/>`verify-job-materials.ts` |
| `services/api/src/job-materials/job-materials.module.ts` | `verify-job-materials.ts` |
| `services/api/src/job-materials/job-materials.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-job-materials.ts` |
| `services/api/src/job-materials/job-materials.types.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/src/job-sync/job-sync.controller.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-backend-p0-http.ts`<br/>`verify-job-sync.ts` |
| `services/api/src/job-sync/job-sync.module.ts` | `verify-job-data-quality.ts` |
| `services/api/src/job-sync/job-sync.service.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-backend-p0-http.ts`<br/>`verify-content-pipeline-e2e.ts`<br/>`verify-import-review-reset.mjs`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-headcount.ts`<br/>`verify-job-sync.ts`<br/>`verify-job-validity-expiry.ts`<br/>`verify-partner-source-capabilities.ts`<br/>`verify-recruitment-emergency-scope.ts` |
| `services/api/src/jobs/admin-fairs.controller.ts` | `verify-jobfair-venue-guide.ts`<br/>`verify-multipart-field-nesting.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/admin-fairs.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-admin-fairs.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/campus-recruitment-stats.rules.ts` | `verify-campus-recruitment-stats.ts` |
| `services/api/src/jobs/campus-recruitment-stats.service.ts` | `verify-campus-recruitment-stats.ts`<br/>`verify-kiosk-job-board-switch.ts` |
| `services/api/src/jobs/data-source-credential-policy.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-partner-source-capabilities.ts` |
| `services/api/src/jobs/dto/admin-fair.dto.ts` | `verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts` |
| `services/api/src/jobs/dto/data-source.dto.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-partner-source-capabilities.ts` |
| `services/api/src/jobs/dto/excel-import.dto.ts` | `verify-job-customer-sample-readiness.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-headcount.ts`<br/>`verify-partner-excel-template.ts` |
| `services/api/src/jobs/dto/import-fairs.dto.ts` | `verify-jobfair-checkin.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-recruitment-integration-readiness.ts` |
| `services/api/src/jobs/dto/import-jobs.dto.ts` | `verify-job-customer-sample-readiness.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-review.ts`<br/>`verify-recruitment-integration-readiness.ts` |
| `services/api/src/jobs/dto/partner-edit.dto.ts` | `verify-jobfair-checkin.ts` |
| `services/api/src/jobs/dto/publish.dto.ts` | `verify-content-trust-publish-gate.ts` |
| `services/api/src/jobs/excel-template.ts` | `verify-job-headcount.ts`<br/>`verify-partner-excel-import.ts`<br/>`verify-partner-excel-template.ts` |
| `services/api/src/jobs/fair-company-print.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-backend-p0-http.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-cjk-font.ts` |
| `services/api/src/jobs/fair-company-zone.service.ts` | `verify-admin-fairs.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/fair-material-print-bridge.cleanup.task.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/src/jobs/fair-material-print-bridge.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-admin-fairs.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-job-sync.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/fair-material-signing.ts` | `verify-admin-fairs.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/fair-material.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-admin-fairs.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-recruitment-emergency-scope.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/fair-venue-guide.service.ts` | `verify-admin-fairs.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/job-content-screening.ts` | `verify-job-content-screening.ts` |
| `services/api/src/jobs/job-requirement-certificates.ts` | `verify-job-requirement-stats.ts` |
| `services/api/src/jobs/job-requirement-stats.rules.ts` | `verify-job-requirement-stats.ts` |
| `services/api/src/jobs/job-requirement-stats.service.ts` | `verify-backend-p0-http.ts`<br/>`verify-job-requirement-stats.ts`<br/>`verify-kiosk-job-board-switch.ts` |
| `services/api/src/jobs/job-validity.ts` | `verify-job-validity-expiry.ts` |
| `services/api/src/jobs/jobs-admin.service.ts` | `verify-admin-fairs.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-bulk-publish.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-review.ts`<br/>`verify-job-validity-expiry.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-publish-expiry-completeness.ts`<br/>`verify-recruitment-emergency-scope.ts` |
| `services/api/src/jobs/jobs-excel.service.ts` | `verify-admin-fairs.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-headcount.ts`<br/>`verify-job-review.ts`<br/>`verify-job-validity-expiry.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-excel-import.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-public-fair-demo-guard.ts` |
| `services/api/src/jobs/jobs-kiosk.service.ts` | `verify-admin-fairs.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-bulk-publish.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-fair-stats-truth.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-headcount.ts`<br/>`verify-job-requirement-stats.ts`<br/>`verify-job-review.ts`<br/>`verify-job-validity-expiry.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-public-fair-demo-guard.ts` |
| `services/api/src/jobs/jobs-partner.service.ts` | `verify-admin-fairs.ts`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-backend-p0-http.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-headcount.ts`<br/>`verify-job-review.ts`<br/>`verify-job-validity-expiry.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-partner-source-capabilities.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/jobs-shared.ts` | `verify-datetime-honesty.mjs`<br/>`verify-beijing-display-time.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-fair-stats-truth.ts`<br/>`verify-job-content-screening.ts`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-validity-expiry.ts`<br/>`verify-partner-excel-import.ts` |
| `services/api/src/jobs/jobs.controller.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-backend-p0-http.ts`<br/>`verify-job-ai-ops-dashboard.ts`<br/>`verify-job-requirement-stats.ts`<br/>`verify-job-review.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-multipart-field-nesting.ts`<br/>`verify-partner-excel-import.ts`<br/>`verify-partner-excel-template.ts` |
| `services/api/src/jobs/jobs.module.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-campus-recruitment-stats.ts`<br/>`verify-job-data-quality.ts` |
| `services/api/src/jobs/jobs.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-admin-fairs.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-bulk-publish.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-review.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-publish-expiry-completeness.ts`<br/>`verify-recruitment-hosting-default-off.ts`<br/>`verify-recruitment-integration-readiness.ts` |
| `services/api/src/jobs/kiosk-campus-recruitment-stats.controller.ts` | `verify-campus-recruitment-stats.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-throttle-dimension.ts` |
| `services/api/src/jobs/partner-capabilities.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-org-type-enum-sync.ts` |
| `services/api/src/jobs/partner-fairs.controller.ts` | `verify-multipart-field-nesting.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/jobs/partner-import-file.ts` | `verify-partner-excel-import.ts` |
| `services/api/src/jobs/recruitment-integration.contract.ts` | `verify-recruitment-integration-readiness.ts` |
| `services/api/src/jobs/recruitment-integration.controller.ts` | `verify-recruitment-integration-readiness.ts` |
| `services/api/src/jobs/work-type.ts` | `verify-job-customer-sample-readiness.ts` |
| `services/api/src/kiosk-session/dto/kiosk-session.dto.ts` | `verify-kiosk-session.ts` |
| `services/api/src/kiosk-session/kiosk-session-retention.task.ts` | `verify-kiosk-session.ts` |
| `services/api/src/kiosk-session/kiosk-session.controller.ts` | `verify-ai-access.ts`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-kiosk-session.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/kiosk-session/kiosk-session.queries.ts` | `verify-kiosk-session.ts` |
| `services/api/src/kiosk-session/kiosk-session.service.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-kiosk-session.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/legal/admin-legal-docs.controller.ts` | `verify-legal-doc-version.ts` |
| `services/api/src/legal/dto/admin-legal-doc.dto.ts` | `verify-legal-doc-version.ts` |
| `services/api/src/legal/legal-constants.ts` | `verify-legal-doc-version.ts` |
| `services/api/src/legal/legal.controller.ts` | `verify-ai-access.ts`<br/>`verify-legal-doc-version.ts` |
| `services/api/src/legal/legal.service.ts` | `verify-legal-doc-version.ts` |
| `services/api/src/licenses/credit-code.ts` | `verify-license-state.ts` |
| `services/api/src/licenses/license-clock.ts` | `verify-branding.ts` |
| `services/api/src/licenses/license-expiry-alert.service.ts` | `verify-license-runtime.ts`<br/>`verify-license-state.ts` |
| `services/api/src/licenses/license-input.ts` | `verify-license-state.ts` |
| `services/api/src/licenses/license-state.ts` | `verify-license-state.ts` |
| `services/api/src/licenses/license-time.ts` | `verify-license-state.ts` |
| `services/api/src/licenses/license.module.ts` | `verify-license-state.ts` |
| `services/api/src/licenses/license.types.ts` | `verify-license-state.ts` |
| `services/api/src/licenses/partner-license-write.interceptor.ts` | `verify-license-state.ts` |
| `services/api/src/licenses/partner-write-policy.ts` | `verify-license-state.ts` |
| `services/api/src/main.ts` | `verify-sms-egress-limits.ts` |
| `services/api/src/materials/dto/create-material-task.dto.ts` | `verify-guest-file-proof.ts` |
| `services/api/src/materials/image-print-quality.util.ts` | `verify-file-display-truth.ts` |
| `services/api/src/materials/materials-manual-confirmation.service.ts` | `verify-derivation-kind.ts`<br/>`verify-pii-manual-confirm.ts` |
| `services/api/src/materials/materials.access.ts` | `verify-pii-manual-confirm.ts` |
| `services/api/src/materials/materials.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-material-task-token-transport.ts`<br/>`verify-throttle-dimension.ts` |
| `services/api/src/materials/materials.service.ts` | `verify-ai-quota-coverage.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-materials-processing.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-pdf-cmap.ts`<br/>`verify-pdfjs-engine.ts`<br/>`verify-pii-manual-confirm.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-print-param-suggestion.ts` |
| `services/api/src/materials/materials.types.ts` | `verify-print-param-suggestion.ts` |
| `services/api/src/materials/pii-redaction.service.ts` | `verify-materials-processing.ts`<br/>`verify-pii-redaction.ts` |
| `services/api/src/materials/pii-redaction.util.ts` | `verify-pii-redaction.ts` |
| `services/api/src/materials/pii-scan.util.ts` | `verify-pdf-cmap.ts`<br/>`verify-pdfjs-engine.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-scan-device-idscan.ts` |
| `services/api/src/materials/print-param-suggestion.rules.ts` | `verify-print-param-suggestion.ts` |
| `services/api/src/materials/print-param-suggestion.service.ts` | `verify-print-param-suggestion.ts` |
| `services/api/src/materials/print-param-suggestion.types.ts` | `verify-print-param-suggestion.ts` |
| `services/api/src/member-assets/member-assets.controller.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-member-closure.ts`<br/>`verify-member-qa-records.ts`<br/>`verify-wave2-account-rebind.ts` |
| `services/api/src/member-assets/member-assets.module.ts` | `verify-conversation-memory-forget.ts` |
| `services/api/src/member-assets/member-assets.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-user-text-retention.ts`<br/>`verify-assess-isolation.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-career-plan.ts`<br/>`verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-document-page-count.ts`<br/>`verify-fair-visit-plan.ts`<br/>`verify-job-fit.ts`<br/>`verify-job-materials.ts`<br/>`verify-member-assets.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-member-qa-records.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-scan-return-documents.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-wave2-account-rebind.ts` |
| `services/api/src/member-assets/member-assets.types.ts` | `verify-assess-isolation.ts`<br/>`verify-document-page-count.ts` |
| `services/api/src/member-auth/dto/member-login.dto.ts` | `verify-legal-doc-version.ts` |
| `services/api/src/member-auth/dto/member-step-up.dto.ts` | `verify-member-step-up.ts` |
| `services/api/src/member-auth/dto/phone-rebind.dto.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/src/member-auth/legal-docs-published-guard.ts` | `verify-legal-doc-version.ts` |
| `services/api/src/member-auth/member-auth.controller.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-access.ts`<br/>`verify-member-account-status.ts`<br/>`verify-member-step-up.ts`<br/>`verify-sms-budget.ts`<br/>`verify-sms-egress-limits.ts`<br/>`verify-wave2-account-rebind.ts` |
| `services/api/src/member-auth/member-auth.module.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-sms-budget.ts`<br/>`verify-sms-egress-limits.ts`<br/>`verify-wave2-account-rebind.ts` |
| `services/api/src/member-auth/member-auth.service.ts` | `verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-legal-doc-version.ts`<br/>`verify-member-account-status.ts`<br/>`verify-member-auth.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-member-sms-provider-errors.ts`<br/>`verify-sms-budget.ts`<br/>`verify-sms-egress-limits.ts` |
| `services/api/src/member-auth/member-phone-rebind.service.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-member-auth-races.ts`<br/>`verify-member-restore.ts`<br/>`verify-wave2-account-rebind.ts` |
| `services/api/src/member-auth/member-qr-login.service.ts` | `verify-legal-doc-version.ts`<br/>`verify-member-auth-races.ts`<br/>`verify-member-auth.ts` |
| `services/api/src/member-auth/member-restore.service.ts` | `verify-member-data-retention.ts`<br/>`verify-member-restore.ts` |
| `services/api/src/member-auth/member-step-up.service.ts` | `verify-member-closure.ts`<br/>`verify-member-step-up.ts` |
| `services/api/src/member-auth/member-step-up.types.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-member-step-up.ts`<br/>`verify-wave2-account-rebind.ts` |
| `services/api/src/member-auth/sms/sms-budget.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-sms-budget.ts`<br/>`verify-sms-egress-limits.ts` |
| `services/api/src/member-auth/sms/sms-code-throttle.ts` | `verify-sms-egress-limits.ts` |
| `services/api/src/member-auth/sms/sms-egress-config.ts` | `verify-sms-egress-limits.ts` |
| `services/api/src/member-auth/sms/sms-egress-limits.ts` | `verify-sms-egress-limits.ts` |
| `services/api/src/member-auth/sms/sms-sender.ts` | `verify-ai-endpoint-allowlist.ts`<br/>`verify-change-password.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-member-sms-provider-errors.ts`<br/>`verify-member-step-up.helpers.ts`<br/>`verify-member-step-up.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-sms-budget.ts`<br/>`verify-sms-provider.ts`<br/>`verify-sms-send.ts` |
| `services/api/src/member-benefits/admin-member-benefits.controller.ts` | `verify-member-benefits-admin.ts` |
| `services/api/src/member-benefits/admin-member-benefits.service.ts` | `verify-ai-quota.ts`<br/>`verify-member-benefits-admin.ts` |
| `services/api/src/member-benefits/dto/admin-member-benefits.dto.ts` | `verify-ai-quota.ts` |
| `services/api/src/member-benefits/member-benefits.service.ts` | `verify-benefit-activities.ts`<br/>`verify-member-benefits-admin.ts`<br/>`verify-member-favorites-benefits.ts`<br/>`verify-wave3-print-aftercare.ts` |
| `services/api/src/member-benefits/member-benefits.types.ts` | `verify-ai-contract-mirror.mjs`<br/>`verify-ai-quota.ts` |
| `services/api/src/member-favorites/member-favorites.controller.ts` | `verify-kiosk-job-board-switch.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/member-favorites/member-favorites.service.ts` | `verify-kiosk-job-board-switch.ts`<br/>`verify-member-favorites-benefits.ts`<br/>`verify-policies.ts` |
| `services/api/src/member-feedback/admin-member-feedback.controller.ts` | `verify-feedback-notifications.ts` |
| `services/api/src/member-feedback/dto/kiosk-feedback.dto.ts` | `verify-kiosk-feedback-entry.mjs`<br/>`verify-kiosk-anonymous-feedback.ts` |
| `services/api/src/member-feedback/dto/member-feedback.dto.ts` | `verify-kiosk-anonymous-feedback.ts` |
| `services/api/src/member-feedback/kiosk-feedback.controller.ts` | `verify-kiosk-anonymous-feedback.ts` |
| `services/api/src/member-feedback/kiosk-feedback.service.ts` | `verify-kiosk-anonymous-feedback.ts` |
| `services/api/src/member-feedback/member-feedback.controller.ts` | `verify-feedback-notifications.ts`<br/>`verify-kiosk-anonymous-feedback.ts` |
| `services/api/src/member-feedback/member-feedback.service.ts` | `verify-feedback-notifications.ts` |
| `services/api/src/member-notifications/admin-member-notifications.controller.ts` | `verify-feedback-notifications.ts` |
| `services/api/src/member-notifications/member-notifications.controller.ts` | `verify-feedback-notifications.ts` |
| `services/api/src/member-notifications/member-notifications.service.ts` | `verify-feedback-notifications.ts` |
| `services/api/src/member-print-orders/member-order-claim-here.service.ts` | `verify-member-closure.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-cloud-print-m2.ts` |
| `services/api/src/member-print-orders/member-order-timeline.service.ts` | `verify-copy-c1a.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-pickup-code-resume.ts` |
| `services/api/src/member-print-orders/member-order-timeline.status.ts` | `verify-member-order-timeline.ts` |
| `services/api/src/member-print-orders/member-print-order-create.service.ts` | `verify-package-chain.mjs`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-copy-c1a.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-print-color-duplex-capability.ts` |
| `services/api/src/member-print-orders/member-print-orders.controller.ts` | `verify-ai-access.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-orders.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-pickup-code-share.ts` |
| `services/api/src/member-print-orders/member-print-orders.service.ts` | `verify-copy-c1a.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-orders.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-pickup-code-resume.ts` |
| `services/api/src/member-print-orders/member-print-orders.types.ts` | `verify-member-order-timeline.ts` |
| `services/api/src/member-print-orders/order-submission-ledger.ts` | `verify-member-print-order-idempotency.ts`<br/>`verify-package-order-idempotency.ts` |
| `services/api/src/member-print-orders/package-order.service.ts` | `verify-copy-c1a.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts` |
| `services/api/src/member-print-orders/package-orders.controller.ts` | `verify-ai-access.ts`<br/>`verify-package-order-idempotency-http.ts` |
| `services/api/src/member-print-orders/pickup-code-reissue.service.ts` | `verify-member-closure.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-pickup-code-share.ts` |
| `services/api/src/member-privacy/admin-member-privacy.controller.ts` | `verify-job-ai-privacy.ts`<br/>`verify-member-data-request-state-machine.ts` |
| `services/api/src/member-privacy/member-closure-redis.service.ts` | `verify-member-closure.ts`<br/>`verify-member-restore.ts` |
| `services/api/src/member-privacy/member-closure-retention.ts` | `verify-invoice-real-db.ts`<br/>`verify-member-closure.ts`<br/>`verify-miniapp-virtual-pay.ts` |
| `services/api/src/member-privacy/member-closure.service.ts` | `verify-job-application-track.ts`<br/>`verify-member-closure.ts` |
| `services/api/src/member-privacy/member-data-export-download.service.ts` | `verify-member-closure.ts`<br/>`verify-member-data-export-download.ts`<br/>`verify-member-data-request-truth.ts` |
| `services/api/src/member-privacy/member-data-export-reconciler.service.ts` | `verify-member-data-export-download.ts`<br/>`verify-member-data-request-truth.ts` |
| `services/api/src/member-privacy/member-data-export.controller.ts` | `verify-member-data-export-download.ts` |
| `services/api/src/member-privacy/member-data-export.mapper.ts` | `verify-data-request-ui.mjs`<br/>`verify-ai-usage-retention.ts`<br/>`verify-job-application-track.ts`<br/>`verify-member-data-export.ts`<br/>`verify-member-data-request-contract.ts`<br/>`verify-upload-sessions-member-file.ts` |
| `services/api/src/member-privacy/member-data-export.service.ts` | `verify-member-data-export.ts` |
| `services/api/src/member-privacy/member-data-request.service.ts` | `verify-data-request-ui.mjs`<br/>`verify-job-ai-privacy.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-request-state-machine.ts`<br/>`verify-member-data-request-truth.ts` |
| `services/api/src/member-privacy/member-privacy.controller.ts` | `verify-job-ai-privacy.ts`<br/>`verify-job-fit-governance.ts`<br/>`verify-member-closure.ts` |
| `services/api/src/member-privacy/member-privacy.module.ts` | `verify-job-ai-privacy.ts` |
| `services/api/src/member-privacy/member-privacy.processor.ts` | `verify-member-data-export.ts` |
| `services/api/src/member-privacy/member-privacy.queue.ts` | `verify-member-data-export.ts`<br/>`verify-member-data-request-state-machine.ts` |
| `services/api/src/member-privacy/member-privacy.scheduler.ts` | `verify-member-data-export-download.ts` |
| `services/api/src/member-privacy/member-privacy.service.ts` | `verify-kiosk-ai-declaration.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-career-plan.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-privacy.ts`<br/>`verify-member-data-request-state-machine.ts`<br/>`verify-member-data-request-truth.ts`<br/>`verify-miniapp-review-backend.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-pg-lock-timeout-postgres.ts`<br/>`verify-pg-serialization-conflict.ts`<br/>`verify-resume-ai-consent-wiring.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-layout-adjust-consent.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/member-privacy/member-privacy.types.ts` | `verify-job-ai-privacy.ts` |
| `services/api/src/miniapp-access-token/miniapp-access-token.service.ts` | `verify-miniapp-code.mjs`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts` |
| `services/api/src/mock-interview/asr/asr.service.ts` | `verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/mock-interview/asr/tts.service.ts` | `verify-ai-cost-runtime.ts`<br/>`verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-throttle-dimension.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/mock-interview/interview-practice-sheet-pdf.service.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-mock-interview.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/mock-interview/interview-practice-sheet.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-mock-interview.ts` |
| `services/api/src/mock-interview/interview-report-pdf.service.ts` | `verify-ai-safety-aigc.ts`<br/>`verify-aigc-pdf-metadata.ts`<br/>`verify-cjk-font.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-mock-interview.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/mock-interview/interview-transcript-pdf.service.ts` | `verify-mock-interview.ts` |
| `services/api/src/mock-interview/interview-transcript-print.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/mock-interview/mock-interview-availability.service.ts` | `verify-ai-availability-alignment.ts`<br/>`verify-q22b-manual-interview-http.ts` |
| `services/api/src/mock-interview/mock-interview-charge.ts` | `verify-ai-quota-coverage.ts` |
| `services/api/src/mock-interview/mock-interview-deadline.ts` | `verify-mock-interview-deadline.ts` |
| `services/api/src/mock-interview/mock-interview-llm.service.ts` | `verify-ai-availability-alignment.ts`<br/>`verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-llm-account-unavailable.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-mask-before-truncate.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/mock-interview/mock-interview.controller.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-access.ts`<br/>`verify-ai-availability-alignment.ts`<br/>`verify-ai-cost-coverage.ts`<br/>`verify-ai-cost-runtime.ts`<br/>`verify-ai-cost-ui-coverage.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-multipart-field-nesting.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/mock-interview/mock-interview.module.ts` | `verify-ai-down-fallbacks.mjs`<br/>`verify-ai-availability-alignment.ts` |
| `services/api/src/mock-interview/mock-interview.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-ai-down-fallbacks.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-ai-cost-ui-coverage.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-user-text-retention.ts`<br/>`verify-beijing-display-time.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-mask-before-truncate.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-resume-ai-consent-wiring.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/notifications/notifications.controller.ts` | `verify-backend-p0-contracts.mjs` |
| `services/api/src/official-channels/dto/official-channel.dto.ts` | `verify-official-channels.ts` |
| `services/api/src/official-channels/official-channel.constants.ts` | `verify-official-channels.ts` |
| `services/api/src/official-channels/official-channels.controller.ts` | `verify-official-channels.ts` |
| `services/api/src/official-channels/official-channels.service.ts` | `verify-compliance-copy.mjs`<br/>`verify-official-channels.ts` |
| `services/api/src/official-channels/registrable-domain.ts` | `verify-official-channels.ts` |
| `services/api/src/offline-agencies/admin-offline-agencies.controller.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-backend-p0-http.ts` |
| `services/api/src/offline-agencies/dto/create-offline-agency.dto.ts` | `verify-admin-offline-agencies-ui.mjs` |
| `services/api/src/offline-agencies/kiosk-offline-jobs.controller.ts` | `verify-kiosk-job-board-switch.ts` |
| `services/api/src/offline-agencies/offline-agencies.service.ts` | `verify-admin-offline-agencies-ui.mjs`<br/>`verify-fusion-w4.mjs`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-backend-p0-http.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-offline-agencies-contract.ts`<br/>`verify-offline-agencies-page.ts`<br/>`verify-recruitment-emergency-scope.ts` |
| `services/api/src/orgs/admin-org-account-view.ts` | `verify-admin-orgs-delete-schema.ts`<br/>`verify-partner-account-action-schema.ts` |
| `services/api/src/orgs/admin-org-content-trust.service.ts` | `verify-admin-content-trust-ui.mjs`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/orgs/admin-orgs.controller.ts` | `verify-admin-content-trust-ui.mjs`<br/>`verify-partner-contact-phone-registration.ts` |
| `services/api/src/orgs/admin-orgs.service.ts` | `verify-admin-orgs-delete-concurrency.ts`<br/>`verify-admin-orgs-delete-schema.ts`<br/>`verify-admin-orgs.ts`<br/>`verify-admin-session-revocation.ts`<br/>`verify-branding.ts`<br/>`verify-org-type-enum-sync.ts`<br/>`verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action-schema.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-partner-email-login-alias.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-partner-smart-campus.ts`<br/>`verify-pg-serialization-conflict-postgres.ts`<br/>`verify-pg-serialization-conflict.ts`<br/>`verify-policy-scope.ts`<br/>`verify-terminal-charge-public-reset.ts`<br/>`verify-terminal-charge-settings.ts` |
| `services/api/src/orgs/contact-phone-change.ts` | `verify-partner-contact-phone-registration.ts` |
| `services/api/src/orgs/dto/admin-org.dto.ts` | `verify-branding.ts`<br/>`verify-org-type-enum-sync.ts` |
| `services/api/src/orgs/dto/partner-account-action.dto.ts` | `verify-partner-account-action.ts` |
| `services/api/src/orgs/dto/register-partner-contact-phone.dto.ts` | `verify-partner-contact-phone-registration.ts` |
| `services/api/src/orgs/parked-org-types.ts` | `verify-admin-parked-recruitment-ui.mjs` |
| `services/api/src/orgs/partner-contact-phone-registration.service.ts` | `verify-partner-contact-phone-registration.ts` |
| `services/api/src/orgs/partner-stats.controller.ts` | `verify-partner-stats-contract.ts`<br/>`verify-terminal-charge-settings.ts` |
| `services/api/src/orgs/partner-stats.service.ts` | `verify-partner-stats-contract.ts`<br/>`verify-terminal-charge-settings.ts` |
| `services/api/src/orgs/partner-terminal-ops.ts` | `verify-org-device-alert.ts` |
| `services/api/src/payment/admin-billing.controller.ts` | `verify-admin-billing.ts`<br/>`verify-terminal-charge-settings.ts` |
| `services/api/src/payment/admin-billing.service.ts` | `verify-admin-billing.ts`<br/>`verify-copy-quota.ts`<br/>`verify-terminal-charge-settings.ts` |
| `services/api/src/payment/admin-order-actions.controller.ts` | `verify-api20-manual-refund.ts`<br/>`verify-order.ts`<br/>`verify-payment-flow.ts`<br/>`verify-pickup-code-resume.ts` |
| `services/api/src/payment/channel-accepted-signal.ts` | `verify-payment-codepay.ts`<br/>`verify-payment-flow.ts`<br/>`verify-reconciliation.ts` |
| `services/api/src/payment/code-payment-convergence.task.ts` | `verify-payment-codepay.ts` |
| `services/api/src/payment/copy-pricing.ts` | `verify-copy-c1a.ts`<br/>`verify-copy-quota.ts`<br/>`verify-terminal-charge-settings.ts` |
| `services/api/src/payment/dto/admin-billing.dto.ts` | `verify-admin-billing.ts` |
| `services/api/src/payment/dto/order-action.dto.ts` | `verify-order.ts`<br/>`verify-payment-flow.ts`<br/>`verify-refund-idempotent.ts` |
| `services/api/src/payment/effective-user-prices.ts` | `verify-terminal-charge-public-reset.ts`<br/>`verify-terminal-charge-settings.ts` |
| `services/api/src/payment/member-service-order.controller.ts` | `verify-member-service-orders.ts` |
| `services/api/src/payment/member-service-order.service.ts` | `verify-member-service-orders.ts` |
| `services/api/src/payment/online-payment.service.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-admin-print-scan.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-payment-codepay.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/payment/order-quote.controller.ts` | `verify-ai-access.ts` |
| `services/api/src/payment/order-quote.service.ts` | `verify-kiosk-cashier-ui.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-param-suggestion.ts`<br/>`verify-print-parameter-capability.ts`<br/>`verify-queue-dispatch-printer-status.ts` |
| `services/api/src/payment/order-status.service.ts` | `verify-admin-fairs.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-career-plan-degraded.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-print-jobs.ts`<br/>`verify-redemption-audit.ts`<br/>`verify-refund-convergence.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/payment/payment-provider.factory.ts` | `verify-admin-print-scan.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-order.ts`<br/>`verify-payment-codepay.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-print-rollout-config.ts`<br/>`verify-refund-convergence.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-orders-concurrency.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/payment/payment-provider.types.ts` | `verify-admin-orders-refund.ts`<br/>`verify-admin-print-outcome.ts`<br/>`verify-api20-manual-refund.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-order-sandbox-simulate.ts`<br/>`verify-service-orders-concurrency.ts` |
| `services/api/src/payment/payment-session-token.ts` | `verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-admin-print-scan.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-member-print-orders.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-codepay.ts`<br/>`verify-payment-flow.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-retry-lock-postgres.ts`<br/>`verify-refund-idempotent.ts` |
| `services/api/src/payment/payment.controller.ts` | `verify-price-single-source.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-ai-access.ts`<br/>`verify-payment-codepay.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/payment/payment.module.ts` | `verify-payment-codepay.ts`<br/>`verify-pickup-code-share.ts` |
| `services/api/src/payment/payment.types.ts` | `verify-admin-order-filters.ts` |
| `services/api/src/payment/pending-refund-signal.ts` | `verify-admin-orders-readonly.ts`<br/>`verify-admin-pending-dispose.ts`<br/>`verify-admin-print-outcome.ts`<br/>`verify-api20-manual-refund.ts`<br/>`verify-member-print-orders.ts`<br/>`verify-payment-flow.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-queue-timeout.ts`<br/>`verify-print-reliability-http.ts`<br/>`verify-refund-real-channels.ts` |
| `services/api/src/payment/pickup-expiry-refund.service.ts` | `verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts` |
| `services/api/src/payment/pickup-expiry-refund.task.ts` | `verify-pickup-code-share.ts` |
| `services/api/src/payment/pickup-validity.ts` | `verify-payment-flow.ts`<br/>`verify-pickup-code-share.ts` |
| `services/api/src/payment/price-config.seed.ts` | `verify-admin-billing.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-copy-quota.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pricing.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-rollout-config.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/payment/pricing.service.ts` | `verify-price-single-source.mjs`<br/>`verify-admin-billing.ts`<br/>`verify-admin-fairs.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-copy-quota.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-pricing.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-rollout-config.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/payment/providers/alipay.provider.ts` | `verify-payment-real-channels.ts`<br/>`verify-refund-real-channels.ts` |
| `services/api/src/payment/providers/sandbox-payment.provider.ts` | `verify-admin-print-scan.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-payment-codepay.ts`<br/>`verify-payment-flow.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-orders-concurrency.ts` |
| `services/api/src/payment/providers/wechat-pay.provider.ts` | `verify-payment-codepay.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-refund-convergence.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/payment/qr-payment-expiry.task.ts` | `verify-payment-codepay.ts` |
| `services/api/src/payment/reconciliation.service.ts` | `verify-admin-billing-ui.mjs`<br/>`verify-payment-flow.ts`<br/>`verify-reconciliation.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/payment/refund-amount-hold.ts` | `verify-refund-idempotent.ts` |
| `services/api/src/payment/refund-convergence.task.ts` | `verify-api20-manual-refund.ts`<br/>`verify-refund-convergence.ts` |
| `services/api/src/payment/refund.service.ts` | `verify-admin-orders-refund.ts`<br/>`verify-admin-print-outcome.ts`<br/>`verify-api20-manual-refund.ts`<br/>`verify-order.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-refund-convergence.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-orders-concurrency.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/payment/service-order.controller.ts` | `verify-service-order-interview-report.ts` |
| `services/api/src/payment/service-order.intercept.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/payment/service-order.payment.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-order-sandbox-simulate.ts`<br/>`verify-service-orders-concurrency.ts`<br/>`verify-service-orders-settle.ts` |
| `services/api/src/payment/service-order.policy.ts` | `verify-service-order-interview-report.ts`<br/>`verify-service-orders-concurrency.ts`<br/>`verify-service-orders.ts` |
| `services/api/src/payment/service-order.ref.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-service-order-open-ref-postgres.ts`<br/>`verify-service-orders-settle.ts` |
| `services/api/src/payment/service-order.service.ts` | `verify-backend-error-copy-coverage.mjs`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-service-order-interview-report.ts` |
| `services/api/src/payment/service-order.settle.ts` | `verify-backend-error-copy-coverage.mjs` |
| `services/api/src/payment/terminal-charge-public-reset.ts` | `verify-terminal-charge-public-reset.ts` |
| `services/api/src/payment/terminal-charge-settings.ts` | `verify-service-orders-concurrency.ts`<br/>`verify-terminal-charge-binding-race.ts`<br/>`verify-terminal-charge-public-reset.ts`<br/>`verify-terminal-charge-settings.ts` |
| `services/api/src/payment/terminal-charge.contract.ts` | `verify-admin-billing.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pricing.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-service-orders-settle.ts`<br/>`verify-terminal-charge-binding-race.ts`<br/>`verify-terminal-charge-public-reset.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/policies/dto/policy.dto.ts` | `verify-policies.ts`<br/>`verify-policy-eligibility.ts`<br/>`verify-policy-publish-gates.ts` |
| `services/api/src/policies/policies.controller.ts` | `verify-license-state.ts`<br/>`verify-policies.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/policies/policies.module.ts` | `verify-background-task-safety.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/policies/policies.service.ts` | `verify-assess-isolation.ts`<br/>`verify-bulk-publish.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-license-state.ts`<br/>`verify-policies.ts`<br/>`verify-policy-eligibility-authoring.ts`<br/>`verify-policy-eligibility.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-publish-gates.ts`<br/>`verify-policy-scope.ts`<br/>`verify-publish-expiry-completeness.ts` |
| `services/api/src/policies/policy-checklist-layout.ts` | `verify-policy-checklist.ts` |
| `services/api/src/policies/policy-checklist-metadata.ts` | `verify-policy-expiry.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/policies/policy-checklist-pdf.ts` | `verify-policy-checklist.ts` |
| `services/api/src/policies/policy-checklist.controller.ts` | `verify-policy-checklist.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/policies/policy-checklist.service.ts` | `verify-policy-checklist.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/policies/policy-eligibility.engine.ts` | `verify-policy-eligibility-authoring.ts`<br/>`verify-policy-eligibility.ts` |
| `services/api/src/policies/policy-eligibility.service.ts` | `verify-policies.ts`<br/>`verify-policy-eligibility-authoring.ts`<br/>`verify-policy-eligibility.ts` |
| `services/api/src/policies/policy-eligibility.types.ts` | `verify-policy-eligibility-authoring.ts`<br/>`verify-policy-eligibility.ts` |
| `services/api/src/policies/policy-expiry.task.ts` | `verify-background-task-safety.ts`<br/>`verify-policy-expiry.ts` |
| `services/api/src/policies/policy-public-visibility.ts` | `verify-policy-expiry.ts`<br/>`verify-policy-scope.ts` |
| `services/api/src/policies/policy-save-and-publish.ts` | `verify-policy-publish-gates.ts` |
| `services/api/src/policies/policy-scope.service.ts` | `verify-policy-scope.ts` |
| `services/api/src/policies/policy-source-link.ts` | `verify-policy-publish-gates.ts` |
| `services/api/src/policies/policy-validity.ts` | `verify-policy-expiry.ts` |
| `services/api/src/print-conversion/print-conversion.controller.ts` | `verify-ai-access.ts`<br/>`verify-print-conversion.ts` |
| `services/api/src/print-conversion/print-conversion.dto.ts` | `verify-print-conversion.ts` |
| `services/api/src/print-conversion/print-conversion.service.ts` | `verify-derivation-kind.ts`<br/>`verify-print-conversion.ts` |
| `services/api/src/print-jobs/admin-closed-pending-print-task-disposition.service.ts` | `verify-closed-pending-print-task-disposition.ts` |
| `services/api/src/print-jobs/admin-legacy-pending-print-task-disposition.service.ts` | `verify-legacy-pending-print-task-disposition.ts` |
| `services/api/src/print-jobs/admin-print-jobs-abandon.service.ts` | `verify-admin-pending-dispose.ts`<br/>`verify-api20-manual-refund.ts` |
| `services/api/src/print-jobs/admin-print-jobs-verify-outcome.service.ts` | `verify-admin-print-outcome.ts`<br/>`verify-api20-manual-refund.ts` |
| `services/api/src/print-jobs/dto/claim-pickup.dto.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-miniapp-cloud-print-m2.ts` |
| `services/api/src/print-jobs/dto/create-print-job.dto.ts` | `verify-print-color-duplex-capability.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-parameter-capability.ts` |
| `services/api/src/print-jobs/free-print-quota.controller.ts` | `verify-free-print-quota.ts` |
| `services/api/src/print-jobs/free-print-quota.decide.ts` | `verify-copy-quota.ts`<br/>`verify-free-print-quota.ts` |
| `services/api/src/print-jobs/free-print-quota.policy.ts` | `verify-copy-c1b.ts`<br/>`verify-copy-quota.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-package-order-fulfillment.ts` |
| `services/api/src/print-jobs/free-print-quota.service.ts` | `verify-free-print-quota.ts` |
| `services/api/src/print-jobs/free-print-quota.usage.ts` | `verify-copy-quota.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-print-queue-timeout.ts` |
| `services/api/src/print-jobs/material-check-policy.ts` | `verify-profile-documents-inkpaper.mjs`<br/>`verify-derivation-kind.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-scan-device-idscan.ts` |
| `services/api/src/print-jobs/page-range.util.ts` | `verify-pricing.ts` |
| `services/api/src/print-jobs/paid-reprint-eligibility.ts` | `verify-pickup-code-resume.ts` |
| `services/api/src/print-jobs/pickup-claim-lockout.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-pickup-code-share.ts` |
| `services/api/src/print-jobs/pickup-claim-memory.ts` | `verify-pickup-code-share.ts` |
| `services/api/src/print-jobs/pickup-claim-rate-limit.ts` | `verify-pickup-code-share.ts` |
| `services/api/src/print-jobs/pickup-code-resume.ts` | `verify-print-queue-timeout.ts` |
| `services/api/src/print-jobs/pickup-order.service.ts` | `verify-pickup-claim-error-coverage.mjs`<br/>`verify-backend-p0-contracts.mjs`<br/>`verify-free-print-quota.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-print-jobs.ts` |
| `services/api/src/print-jobs/pii-scan-gate.ts` | `verify-pickup-claim-error-coverage.mjs`<br/>`verify-derivation-kind.ts`<br/>`verify-pii-manual-confirm.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-policy-expiry.ts` |
| `services/api/src/print-jobs/print-jobs.controller.ts` | `verify-ai-access.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-terminal-identity.ts`<br/>`verify-throttle-dimension.ts` |
| `services/api/src/print-jobs/print-jobs.service.ts` | `verify-ai-artifact-print-url-contract.mjs`<br/>`verify-contract-review-report-print.mjs`<br/>`verify-profile-commercial-first-batch.mjs`<br/>`verify-profile-feedback-inkpaper.mjs`<br/>`verify-profile-resumes-notifications-inkpaper.mjs`<br/>`verify-admin-fairs.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-closed-pending-print-task-disposition.ts`<br/>`verify-document-conversion.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-legacy-pending-print-task-disposition.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-param-suggestion.ts`<br/>`verify-print-parameter-capability.ts`<br/>`verify-print-queue-timeout.ts`<br/>`verify-print-reliability-http.ts`<br/>`verify-print-retry-lock-postgres.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/print-jobs/print-page-count.service.ts` | `verify-admin-fairs.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-print-jobs.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/print-jobs/print-pricing.ts` | `verify-order.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pricing.ts`<br/>`verify-print-color-duplex-capability.ts` |
| `services/api/src/print-jobs/print-queue-timeout.controller.ts` | `verify-print-queue-timeout.ts` |
| `services/api/src/print-jobs/print-queue-timeout.ts` | `verify-print-queue-timeout.ts`<br/>`verify-print-reliability-http.ts` |
| `services/api/src/print-jobs/self-service-reprint.ts` | `verify-pickup-code-resume.ts` |
| `services/api/src/print-jobs/verified-print-parameters.ts` | `verify-print-truth-hardening.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-param-suggestion.ts`<br/>`verify-print-parameter-capability.ts` |
| `services/api/src/print-sign/print-sign-geometry.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-print-sign.ts` |
| `services/api/src/print-sign/print-sign.controller.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/src/print-sign/print-sign.dto.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/src/print-sign/print-sign.module.ts` | `verify-profile-commercial-first-batch.mjs` |
| `services/api/src/print-sign/print-sign.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-derivation-kind.ts`<br/>`verify-print-sign.ts` |
| `services/api/src/print-sign/print-sign.types.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-print-sign.ts` |
| `services/api/src/prisma/create-client.ts` | `verify-branding-license-migrations.ts`<br/>`verify-first-order-migrations.ts`<br/>`verify-member-closure.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-production-db-guard.ts`<br/>`verify-scan-return-documents.ts`<br/>`verify-scan-tasks.ts` |
| `services/api/src/prisma/pg-session-timeouts.ts` | `verify-pg-lock-timeout-postgres.ts` |
| `services/api/src/prisma/prisma.module.ts` | `verify-internal-accounts.ts`<br/>`verify-resume-parse-intent-http.ts` |
| `services/api/src/prisma/prisma.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-activity-logs.ts`<br/>`verify-admin-billing.ts`<br/>`verify-admin-fairs.ts`<br/>`verify-admin-fulfillment-lists.ts`<br/>`verify-admin-login-hardening.ts`<br/>`verify-admin-ops.ts`<br/>`verify-admin-order-filters.ts`<br/>`verify-admin-orders-readonly.ts`<br/>`verify-admin-orders-refund.ts`<br/>`verify-admin-orgs.ts`<br/>`verify-admin-pending-dispose.ts`<br/>`verify-admin-phone-transfer.ts`<br/>`verify-admin-print-outcome.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-admin-printer-output.ts`<br/>`verify-admin-session-revocation.ts`<br/>`verify-admin-users.ts`<br/>`verify-advisor-qa-history-mask.ts`<br/>`verify-advisor-work.ts`<br/>`verify-ai-cost-coverage.ts`<br/>`verify-ai-quota-admin.ts`<br/>`verify-ai-quota-api.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-quota.ts`<br/>`verify-ai-result-ownership.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-budget.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-ai-usage-retention.ts`<br/>`verify-api20-manual-refund.ts`<br/>`verify-assistant-device-fault-intercept.ts`<br/>`verify-assistant-policy-context.ts`<br/>`verify-assistant-voice.ts`<br/>`verify-audit-logs.ts`<br/>`verify-backend-p0-http.ts`<br/>`verify-benefit-activities.ts`<br/>`verify-benefit-redemption.ts`<br/>`verify-branding.ts`<br/>`verify-bulk-publish.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-career-plan.ts`<br/>`verify-change-password.ts`<br/>`verify-closed-pending-print-task-disposition.ts`<br/>`verify-community-daily-brief.ts`<br/>`verify-companies.ts`<br/>`verify-content-pipeline-e2e.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-contract-review-http.ts`<br/>`verify-conversation-memory-forget-inflight.ts`<br/>`verify-conversation-memory-forget.ts`<br/>`verify-copy-c1a.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-copy-quota.ts`<br/>`verify-cos-files.ts`<br/>`verify-demo-company-unpublish.ts`<br/>`verify-deploy-data-safety-gate.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-document-page-count.ts`<br/>`verify-end-user-asset-ownership.ts`<br/>`verify-external-video-e2e.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-fair-list-integrity.ts`<br/>`verify-fair-visit-review.ts`<br/>`verify-feedback-notifications.ts`<br/>`verify-field-mapping-rule.ts`<br/>`verify-file-admin-delete-audit-postgres.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-file-cleanup-cas-ledger.ts`<br/>`verify-first-admin-bootstrap-postgres.ts`<br/>`verify-first-admin-bootstrap.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-internal-accounts-postgres.ts`<br/>`verify-internal-accounts.ts`<br/>`verify-internal-auth-phone.ts`<br/>`verify-internal-login-real-redis.ts`<br/>`verify-invoice-http.ts`<br/>`verify-invoice-real-db.ts`<br/>`verify-job-ai-backend.ts`<br/>`verify-job-ai-privacy.ts`<br/>`verify-job-application-track.ts`<br/>`verify-job-data-quality.ts`<br/>`verify-job-favorites-http.ts`<br/>`verify-job-fit.ts`<br/>`verify-job-headcount.ts`<br/>`verify-job-materials.ts`<br/>`verify-job-review.ts`<br/>`verify-job-sync.ts`<br/>`verify-job-validity-expiry.ts`<br/>`verify-jobfair-campus-priority.ts`<br/>`verify-jobfair-review.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-kiosk-anonymous-feedback.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-kiosk-session.ts`<br/>`verify-legacy-pending-print-task-disposition.ts`<br/>`verify-materials-processing.ts`<br/>`verify-member-assets-c2d.ts`<br/>`verify-member-assets.ts`<br/>`verify-member-auth.ts`<br/>`verify-member-benefits-admin.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-request-contract.ts`<br/>`verify-member-data-request-truth.ts`<br/>`verify-member-favorites-benefits.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-member-print-orders.ts`<br/>`verify-member-qa-records.ts`<br/>`verify-member-qr-login.ts`<br/>`verify-member-restore.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-member-step-up.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-miniapp-review-backend.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts`<br/>`verify-mock-interview-consent.ts`<br/>`verify-mock-interview-deadline.ts`<br/>`verify-mock-interview.ts`<br/>`verify-official-channels.ts`<br/>`verify-offline-agencies-contract.ts`<br/>`verify-order.ts`<br/>`verify-org-device-alert-http.ts`<br/>`verify-org-device-alert.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-partner-account-action-postgres.ts`<br/>`verify-partner-account-action.ts`<br/>`verify-partner-contact-phone-registration.ts`<br/>`verify-partner-edit.ts`<br/>`verify-partner-email-login-alias.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-partner-org-self.ts`<br/>`verify-partner-smart-campus.ts`<br/>`verify-partner-source-capabilities.ts`<br/>`verify-partner-stats-contract.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pg-lock-timeout-postgres.ts`<br/>`verify-pg-serialization-conflict-postgres.ts`<br/>`verify-pickup-arrival-price-postgres.ts`<br/>`verify-pickup-arrival-price.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-pii-manual-confirm.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-policies.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-policy-eligibility-authoring.ts`<br/>`verify-policy-eligibility.ts`<br/>`verify-policy-expiry.ts`<br/>`verify-policy-publish-gates.ts`<br/>`verify-policy-scope.ts`<br/>`verify-pricing.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-queue-timeout.ts`<br/>`verify-print-reliability-http.ts`<br/>`verify-print-retry-lock-postgres.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-publish-expiry-completeness.ts`<br/>`verify-q22b-manual-interview-http.ts`<br/>`verify-real-resume-diagnosis.ts`<br/>`verify-reconciliation.ts`<br/>`verify-recruitment-content-http.ts`<br/>`verify-recruitment-emergency-scope.ts`<br/>`verify-recruitment-hosting-default-off.ts`<br/>`verify-redemption-audit.ts`<br/>`verify-redis-degradation-truth.ts`<br/>`verify-refund-convergence.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-draft-source.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-optimize.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-parse-submission.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-resume-template-fill.ts`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-scan-device-b4.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-scan-device-b9.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-screensaver-content.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-service-order-open-ref-postgres.ts`<br/>`verify-support-contact.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-binding-race.ts`<br/>`verify-terminal-charge-public-reset.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-credentials.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-provisioning.ts`<br/>`verify-terminal-test-print-seed-guard.ts`<br/>`verify-toolbox-review-workflow.ts`<br/>`verify-trtc-terminal-http.ts`<br/>`verify-upload-sessions-faults.ts`<br/>`verify-upload-sessions-http.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions.ts`<br/>`verify-wave3-print-aftercare.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/recruitment-content/admin-recruitment-content.controller.ts` | `verify-recruitment-content-http.ts` |
| `services/api/src/recruitment-content/recruitment-content-read.service.ts` | `verify-official-channels.ts`<br/>`verify-recruitment-content-http.ts` |
| `services/api/src/recruitment-content/recruitment-content-verify-target.ts` | `verify-recruitment-content-http.ts` |
| `services/api/src/recruitment-content/recruitment-wave2-plan.ts` | `verify-recruitment-wave2-proposed-governance.ts`<br/>`verify-recruitment-wave2-readonly.ts` |
| `services/api/src/recruitment-content/recruitment-wave2-proposed-governance-plan.ts` | `verify-recruitment-wave2-proposed-governance.ts` |
| `services/api/src/recruitment-content/recruitment-wave2-proposed-governance-rules.ts` | `verify-recruitment-wave2-proposed-governance.ts` |
| `services/api/src/recruitment-content/recruitment-wave2-proposed-governance.types.ts` | `verify-recruitment-wave2-proposed-governance.ts` |
| `services/api/src/recruitment-content/recruitment-wave2-target.ts` | `verify-recruitment-wave2-full-inventory.ts`<br/>`verify-recruitment-wave2-readonly.ts` |
| `services/api/src/recruitment-hosting/deployment-ownership.ts` | `verify-deploy-gates-in-sync.mjs`<br/>`verify-deploy-rollback.mjs`<br/>`verify-operator-credential-type.ts`<br/>`verify-production-runtime-gates.ts` |
| `services/api/src/recruitment-hosting/recruitment-emergency.controller.ts` | `verify-official-channels.ts`<br/>`verify-recruitment-emergency-scope.ts` |
| `services/api/src/recruitment-hosting/recruitment-emergency.service.ts` | `verify-compliance-copy.mjs`<br/>`verify-companies.ts`<br/>`verify-job-review.ts`<br/>`verify-official-channels.ts`<br/>`verify-recruitment-emergency-scope.ts` |
| `services/api/src/recruitment-hosting/recruitment-hosting.ts` | `verify-policy-expiry.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/release-provenance/release-activation.ts` | `verify-release-genesis.ts`<br/>`verify-release-provenance.ts` |
| `services/api/src/release-provenance/release-current-launcher.ts` | `verify-release-provenance.ts` |
| `services/api/src/release-provenance/release-genesis-cli.ts` | `verify-release-genesis.ts` |
| `services/api/src/release-provenance/release-genesis.ts` | `verify-release-genesis.ts` |
| `services/api/src/release-provenance/release-guard.ts` | `verify-release-provenance.ts` |
| `services/api/src/release-provenance/release-manifest-cli.ts` | `verify-release-provenance.ts` |
| `services/api/src/release-provenance/release-provenance.ts` | `verify-release-genesis.ts`<br/>`verify-release-provenance.ts` |
| `services/api/src/release-provenance/release-runtime-contract.ts` | `verify-release-genesis.ts`<br/>`verify-release-provenance.ts` |
| `services/api/src/scan-tasks/dto/create-scan-task.dto.ts` | `verify-scan-session-truth.mjs`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-tasks.ts`<br/>`verify-service-orders-settle.ts` |
| `services/api/src/scan-tasks/dto/scan-device-report.dto.ts` | `verify-scan-device-sessions.ts` |
| `services/api/src/scan-tasks/dto/scan-device-settings.dto.ts` | `verify-scan-device-settings.ts` |
| `services/api/src/scan-tasks/scan-device-protocol.ts` | `verify-scan-device-b6.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts` |
| `services/api/src/scan-tasks/scan-device-sessions.service.ts` | `verify-scan-device-b4.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts` |
| `services/api/src/scan-tasks/scan-device.controller.ts` | `verify-ai-access.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts` |
| `services/api/src/scan-tasks/scan-lease.ts` | `verify-scan-device-b6.ts` |
| `services/api/src/scan-tasks/scan-task-reaper.task.ts` | `verify-scan-tasks.ts` |
| `services/api/src/scan-tasks/scan-tasks.controller.ts` | `verify-scan-session-truth.mjs`<br/>`verify-ai-access.ts`<br/>`verify-multipart-field-nesting.ts`<br/>`verify-scan-deliver-filename.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-scan-tasks.ts`<br/>`verify-throttle-dimension.ts` |
| `services/api/src/scan-tasks/scan-tasks.module.ts` | `verify-scan-device-sessions.ts` |
| `services/api/src/scan-tasks/scan-tasks.service.ts` | `verify-scan-session-truth.mjs`<br/>`verify-admin-print-scan.ts`<br/>`verify-pg-serialization-conflict.ts`<br/>`verify-scan-device-b4.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-scan-quiet-period.ts`<br/>`verify-scan-return-documents.ts`<br/>`verify-scan-tasks.ts`<br/>`verify-service-orders-settle.ts` |
| `services/api/src/smart-campus/dto/save-smart-campus-config.dto.ts` | `verify-partner-smart-campus.ts` |
| `services/api/src/smart-campus/smart-campus.module.ts` | `verify-terminal-device-config.ts` |
| `services/api/src/smart-campus/smart-campus.service.ts` | `verify-partner-smart-campus.ts`<br/>`verify-terminal-device-config.ts` |
| `services/api/src/smart-campus/smart-campus.types.ts` | `verify-partner-smart-campus.ts` |
| `services/api/src/storage/cos-signing.ts` | `verify-cos-storage.ts` |
| `services/api/src/storage/cos-storage.backend.ts` | `verify-cos-lifecycle-policy.ts`<br/>`verify-cos-live.ts` |
| `services/api/src/storage/object-key.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-cos-storage.ts`<br/>`verify-member-data-export-files.ts` |
| `services/api/src/storage/storage.interface.ts` | `verify-file-admin-delete-audit-postgres.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-materials-processing.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-print-jobs.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/storage/storage.module.ts` | `verify-contract-review-http.ts`<br/>`verify-resume-parse-intent-http.ts` |
| `services/api/src/storage/storage.service.ts` | `verify-admin-fairs.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-branding.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-content-trust-publish-gate.ts`<br/>`verify-cos-files.ts`<br/>`verify-derivation-kind.ts`<br/>`verify-document-page-count.ts`<br/>`verify-external-video-e2e.ts`<br/>`verify-fair-company-positions.ts`<br/>`verify-fair-info-fields.ts`<br/>`verify-file-admin-delete-audit-postgres.ts`<br/>`verify-file-admin-delete-audit.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-guest-file-proof.ts`<br/>`verify-job-materials.ts`<br/>`verify-jobfair-venue-guide.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-materials-processing.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-data-retention.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-partner-fair-subresources.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-pii-redaction.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-policy-scope.ts`<br/>`verify-print-jobs.ts`<br/>`verify-public-fair-demo-guard.ts`<br/>`verify-recruitment-hosting-default-off.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-resume-draft-versions.ts`<br/>`verify-resume-export-formats.ts`<br/>`verify-resume-export-label.ts`<br/>`verify-resume-generate.ts`<br/>`verify-resume-layout-export.ts`<br/>`verify-resume-optimize.ts`<br/>`verify-resume-parse-intent-http.ts`<br/>`verify-resume-report-export.ts`<br/>`verify-resume-template-fill.ts`<br/>`verify-scan-device-b4.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-scan-return-documents.ts`<br/>`verify-scan-tasks.ts`<br/>`verify-screensaver-content.ts`<br/>`verify-self-assessment-append-file-scope.ts`<br/>`verify-upload-sessions-faults.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/support-contact/support-contact.admin.controller.ts` | `verify-support-contact.ts` |
| `services/api/src/support-contact/support-contact.online.ts` | `verify-support-contact.ts` |
| `services/api/src/support-contact/support-contact.public.controller.ts` | `verify-support-contact.ts` |
| `services/api/src/support-contact/support-contact.service.ts` | `verify-job-application-track.ts`<br/>`verify-support-contact.ts` |
| `services/api/src/sync/dto/webhook-payload.dto.ts` | `verify-job-customer-sample-readiness.ts` |
| `services/api/src/sync/sync.controller.ts` | `verify-ai-access.ts`<br/>`verify-backend-p0-contracts.mjs` |
| `services/api/src/sync/sync.service.ts` | `verify-backend-p0-contracts.mjs`<br/>`verify-job-customer-sample-readiness.ts`<br/>`verify-recruitment-emergency-scope.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/terminals/admin-kiosk-job-board.controller.ts` | `verify-kiosk-job-board-switch.ts` |
| `services/api/src/terminals/admin-printer-output.ts` | `verify-admin-printer-output.ts` |
| `services/api/src/terminals/admin-printer-status.ts` | `verify-queue-dispatch-printer-status.ts`<br/>`verify-terminal-network-diagnostics.ts` |
| `services/api/src/terminals/admin-printers.controller.ts` | `verify-admin-printer-output.ts` |
| `services/api/src/terminals/admin-terminal-batch.controller.ts` | `verify-terminal-batch-activation.ts` |
| `services/api/src/terminals/admin-terminals.controller.ts` | `verify-admin-print-scan.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-terminal-bind-code.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-provisioning.ts` |
| `services/api/src/terminals/admin-toolbox.controller.ts` | `verify-terminal-device-config.ts`<br/>`verify-toolbox-launch-events.ts`<br/>`verify-toolbox-review-workflow.ts` |
| `services/api/src/terminals/claim-unprintable-file.ts` | `verify-payment-flow.ts` |
| `services/api/src/terminals/dto/create-terminal-bind-code.dto.ts` | `verify-terminal-bind-code.ts` |
| `services/api/src/terminals/dto/exchange-terminal-bind-code.dto.ts` | `verify-terminal-bind-code.ts` |
| `services/api/src/terminals/dto/heartbeat.dto.ts` | `verify-print-completion-evidence.ts`<br/>`verify-queue-dispatch-printer-status.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-input-lockout-telemetry.ts`<br/>`verify-terminal-network-diagnostics.ts`<br/>`verify-terminal-printer-queue.ts` |
| `services/api/src/terminals/dto/record-toolbox-launch-event.dto.ts` | `verify-toolbox-launch-events.ts` |
| `services/api/src/terminals/dto/report-scan-deletion-audit.dto.ts` | `verify-copy-c1a.ts`<br/>`verify-scan-deletion-audit-reporting.ts` |
| `services/api/src/terminals/dto/save-toolbox-config.dto.ts` | `verify-terminal-device-config.ts` |
| `services/api/src/terminals/heartbeat-printer-queue.ts` | `verify-terminal-printer-queue.ts` |
| `services/api/src/terminals/kiosk-job-board.service.ts` | `verify-backend-p0-http.ts`<br/>`verify-job-fit.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-recruitment-hosting-default-off.ts` |
| `services/api/src/terminals/print-status-attempt.ts` | `verify-print-jobs.ts` |
| `services/api/src/terminals/printer-availability.ts` | `verify-pickup-claim-error-coverage.mjs`<br/>`verify-print-monitor-truth.ts`<br/>`verify-admin-ops.ts`<br/>`verify-queue-dispatch-printer-status.ts` |
| `services/api/src/terminals/printer-status.ts` | `verify-print-queue-timeout.ts`<br/>`verify-scan-device-sessions.ts` |
| `services/api/src/terminals/release-observation.service.ts` | `verify-pg-serialization-conflict.ts`<br/>`verify-release-observation-contract.mjs`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-home-free-badge.ts` |
| `services/api/src/terminals/scan-deletion-reason-codes.ts` | `verify-copy-c1a.ts`<br/>`verify-scan-deletion-audit-reporting.ts` |
| `services/api/src/terminals/terminal-batch.service.ts` | `verify-terminal-batch-activation.ts` |
| `services/api/src/terminals/terminal-capabilities.service.ts` | `verify-pickup-claim-error-coverage.mjs`<br/>`verify-admin-fairs.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-career-plan-degraded.ts`<br/>`verify-copy-c1a.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-legacy-pending-print-task-disposition.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-audit-postgres.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-print-order-idempotency.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-package-order-idempotency-http.ts`<br/>`verify-package-order-idempotency.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-code-share.ts`<br/>`verify-policy-checklist.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-print-jobs.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-refund-real-channels.ts`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-scan-device-b4.ts`<br/>`verify-scan-device-b6.ts`<br/>`verify-scan-device-b8.ts`<br/>`verify-scan-device-idscan.ts`<br/>`verify-scan-device-lifecycle.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-wechat-refund-notify.ts`<br/>`verify-wechat-refund-regression.ts` |
| `services/api/src/terminals/terminal-capabilities.types.ts` | `verify-admin-print-scan.ts`<br/>`verify-copy-c1a.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-scan-device-sessions.ts` |
| `services/api/src/terminals/terminal-config.types.ts` | `verify-terminal-device-config.ts` |
| `services/api/src/terminals/terminal-credential-security.service.ts` | `verify-copy-c1b.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-bind-code.ts`<br/>`verify-terminal-device-config.ts` |
| `services/api/src/terminals/terminal-heartbeat-retention.task.ts` | `verify-terminal-network-diagnostics.ts` |
| `services/api/src/terminals/terminal-identity.guard.ts` | `verify-ai-quota-api.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-invoice-http.ts`<br/>`verify-kiosk-session.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-official-channels.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-scan-tasks.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-identity.ts`<br/>`verify-trtc-terminal-http.ts` |
| `services/api/src/terminals/terminal-org-assignment.ts` | `verify-first-order-http.ts`<br/>`verify-license-runtime.ts`<br/>`verify-license-state.ts`<br/>`verify-partner-smart-campus.ts`<br/>`verify-service-orders-concurrency.ts`<br/>`verify-terminal-charge-binding-race.ts` |
| `services/api/src/terminals/terminal-session.service.ts` | `verify-ai-quota-api.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-ai-usage-coverage.ts`<br/>`verify-branding.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-invoice-http.ts`<br/>`verify-license-state.ts`<br/>`verify-member-closure.ts`<br/>`verify-member-order-timeline.ts`<br/>`verify-member-print-order-idempotency-http.ts`<br/>`verify-member-service-orders.ts`<br/>`verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts`<br/>`verify-pickup-code-resume.ts`<br/>`verify-pickup-terminal-http.ts`<br/>`verify-print-jobs.ts`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-service-order-interview-report.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-identity.ts`<br/>`verify-trtc-terminal-http.ts` |
| `services/api/src/terminals/terminal-toolbox.service.ts` | `verify-kiosk-cashier-ui.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-order.ts`<br/>`verify-partner-smart-campus.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-print-jobs.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-credentials.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-provisioning.ts`<br/>`verify-terminal-test-print-seed-guard.ts`<br/>`verify-toolbox-launch-events.ts`<br/>`verify-toolbox-micro-app-platform.ts`<br/>`verify-toolbox-review-workflow.ts` |
| `services/api/src/terminals/terminal-utils.ts` | `verify-kiosk-job-board-switch.ts`<br/>`verify-print-rollout-config.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-bind-code.ts` |
| `services/api/src/terminals/terminals-admin.service.ts` | `verify-admin-printer-output.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-legacy-pending-print-task-disposition.ts`<br/>`verify-license-runtime.ts`<br/>`verify-order.ts`<br/>`verify-partner-smart-campus.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-queue-timeout.ts`<br/>`verify-print-rollout-config.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-input-lockout-telemetry.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-credentials.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-network-diagnostics.ts`<br/>`verify-terminal-printer-queue.ts`<br/>`verify-terminal-provisioning.ts`<br/>`verify-terminal-test-print-seed-guard.ts` |
| `services/api/src/terminals/terminals-agent.service.ts` | `verify-print-truth-hardening.ts`<br/>`verify-admin-ops.ts`<br/>`verify-admin-print-scan.ts`<br/>`verify-background-task-safety.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-kiosk-job-board-switch.ts`<br/>`verify-legacy-pending-print-task-disposition.ts`<br/>`verify-miniapp-cloud-print-m2.ts`<br/>`verify-order.ts`<br/>`verify-package-order-fulfillment.ts`<br/>`verify-partner-smart-campus.ts`<br/>`verify-payment-flow.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-pg-lock-timeout-postgres.ts`<br/>`verify-print-completion-evidence.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-queue-timeout.ts`<br/>`verify-print-rollout-config.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-queue-dispatch-printer-status.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-input-lockout-telemetry.ts`<br/>`verify-terminal-batch-activation.ts`<br/>`verify-terminal-bind-code.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-credentials.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-network-diagnostics.ts`<br/>`verify-terminal-printer-queue.ts`<br/>`verify-terminal-provisioning.ts`<br/>`verify-terminal-status-idempotency.ts`<br/>`verify-terminal-test-print-seed-guard.ts` |
| `services/api/src/terminals/terminals.controller.ts` | `verify-ai-access.ts`<br/>`verify-print-color-duplex-capability.ts`<br/>`verify-release-observation-contract.mjs`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-terminal-bind-code.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-identity.ts`<br/>`verify-terminal-provisioning.ts`<br/>`verify-throttle-dimension.ts`<br/>`verify-toolbox-launch-events.ts` |
| `services/api/src/terminals/terminals.module.ts` | `verify-admin-printer-output.ts`<br/>`verify-terminal-network-diagnostics.ts` |
| `services/api/src/terminals/terminals.service.ts` | `verify-admin-printer-output.ts`<br/>`verify-copy-c1b.ts`<br/>`verify-free-print-quota.ts`<br/>`verify-kiosk-cashier-ui.ts`<br/>`verify-legacy-pending-print-task-disposition.ts`<br/>`verify-order.ts`<br/>`verify-partner-smart-campus.ts`<br/>`verify-payment-real-channels.ts`<br/>`verify-print-jobs.ts`<br/>`verify-print-rollout-config.ts`<br/>`verify-print-scan-first-release.ts`<br/>`verify-refund-idempotent.ts`<br/>`verify-scan-deletion-audit-reporting.ts`<br/>`verify-scan-device-sessions.ts`<br/>`verify-scan-device-settings.ts`<br/>`verify-terminal-bind-code.ts`<br/>`verify-terminal-charge-settings.ts`<br/>`verify-terminal-credentials.ts`<br/>`verify-terminal-device-config.ts`<br/>`verify-terminal-home-free-badge.ts`<br/>`verify-terminal-provisioning.ts`<br/>`verify-terminal-test-print-seed-guard.ts` |
| `services/api/src/terminals/toolbox-governance.helpers.ts` | `verify-toolbox-review-workflow.ts` |
| `services/api/src/terminals/toolbox-governance.service.ts` | `verify-toolbox-review-workflow.ts` |
| `services/api/src/terminals/toolbox-governance.ts` | `verify-toolbox-micro-app-platform.ts`<br/>`verify-toolbox-review-workflow.ts` |
| `services/api/src/terminals/toolbox-policy.ts` | `verify-terminal-device-config.ts`<br/>`verify-toolbox-micro-app-platform.ts` |
| `services/api/src/terminals/toolbox-projection.ts` | `verify-toolbox-review-workflow.ts` |
| `services/api/src/trtc/digital-human-availability.ts` | `verify-ai-availability-alignment.ts`<br/>`verify-q22b-digital-human-endpoint.ts`<br/>`verify-trtc-llm-proxy.ts` |
| `services/api/src/trtc/tencent-api.util.ts` | `verify-ai-endpoint-allowlist.ts` |
| `services/api/src/trtc/trtc-delegated-endpoints.ts` | `verify-trtc-llm-proxy.ts` |
| `services/api/src/trtc/trtc-llm-proxy.controller.ts` | `verify-ai-access.ts`<br/>`verify-trtc-llm-proxy.ts` |
| `services/api/src/trtc/trtc-llm-proxy.service.ts` | `verify-trtc-llm-proxy.ts` |
| `services/api/src/trtc/trtc-llm-safety.ts` | `verify-assistant-device-fault.ts` |
| `services/api/src/trtc/trtc-session-registry.service.ts` | `verify-ai-safety-lexicon.ts`<br/>`verify-trtc-session-deadline.ts` |
| `services/api/src/trtc/trtc.controller.ts` | `verify-ai-access.ts`<br/>`verify-ai-availability-alignment.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-trtc-llm-proxy.ts`<br/>`verify-trtc-ownership.ts`<br/>`verify-trtc-terminal-http.ts` |
| `services/api/src/trtc/trtc.module.ts` | `verify-trtc-llm-proxy.ts`<br/>`verify-trtc-ownership.ts`<br/>`verify-trtc-terminal-http.ts` |
| `services/api/src/trtc/trtc.service.ts` | `verify-ai-availability-alignment.ts`<br/>`verify-ai-endpoint-allowlist.ts`<br/>`verify-ai-quota-coverage.ts`<br/>`verify-ai-safety-aigc.ts`<br/>`verify-ai-safety-lexicon.ts`<br/>`verify-assistant-device-fault.ts`<br/>`verify-llm-input-pii-mask.ts`<br/>`verify-llm-thinking-off.ts`<br/>`verify-q22b-digital-human-endpoint.ts`<br/>`verify-trtc-llm-proxy.ts`<br/>`verify-trtc-ownership.ts`<br/>`verify-trtc-session-deadline.ts`<br/>`verify-trtc-terminal-http.ts` |
| `services/api/src/upload-sessions/upload-scene.ts` | `verify-upload-scene.ts` |
| `services/api/src/upload-sessions/upload-session-object-delete.ts` | `verify-upload-sessions.ts` |
| `services/api/src/upload-sessions/upload-sessions.controller.ts` | `verify-ai-access.ts`<br/>`verify-multipart-field-nesting.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/src/upload-sessions/upload-sessions.dto.ts` | `verify-resume-phone-upload-ui.mjs`<br/>`verify-upload-sessions-signature.ts` |
| `services/api/src/upload-sessions/upload-sessions.service.ts` | `verify-profile-commercial-first-batch.mjs`<br/>`verify-upload-scene.ts`<br/>`verify-upload-sessions-faults.ts`<br/>`verify-upload-sessions-member-file.ts`<br/>`verify-upload-sessions.ts` |
| `services/api/src/virtual-pay/virtual-pay-admin.controller.ts` | `verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/virtual-pay-admin.service.ts` | `verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/virtual-pay-credit-redeem.controller.ts` | `verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts` |
| `services/api/src/virtual-pay/virtual-pay-credit-redeem.service.ts` | `verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts` |
| `services/api/src/virtual-pay/virtual-pay-credits.controller.ts` | `verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/virtual-pay-credits.service.ts` | `verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/virtual-pay-order.controller.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/virtual-pay-order.service.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/virtual-pay-reconcile.service.ts` | `verify-miniapp-virtual-pay-p2.ts` |
| `services/api/src/virtual-pay/virtual-pay-refund.service.ts` | `verify-miniapp-virtual-pay-p2-postgres.ts`<br/>`verify-miniapp-virtual-pay-p2.ts` |
| `services/api/src/virtual-pay/virtual-pay-settings.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/virtual-pay.contract.ts` | `verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/wechat-miniapp-message.controller.ts` | `verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts` |
| `services/api/src/virtual-pay/wechat-miniapp-message.service.ts` | `verify-miniapp-virtual-pay-p2.ts`<br/>`verify-miniapp-virtual-pay-postgres.ts`<br/>`verify-miniapp-virtual-pay.ts` |

</details>
