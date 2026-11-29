import { Module } from '@nestjs/common'
import { AiAccessModule } from '../ai-access/ai-access.module'
import { AiModule } from '../ai/ai.module'
import { TerminalsModule } from '../terminals/terminals.module'
import { TrtcController } from './trtc.controller'
import { trtcLlmProxyControllers } from './trtc-llm-proxy.controller'
import { TrtcLlmProxyService } from './trtc-llm-proxy.service'
import { TrtcSessionRegistry } from './trtc-session-registry.service'
import { TrtcService } from './trtc.service'

@Module({
  imports:     [TerminalsModule, AiModule, AiAccessModule],
  // 语音转发端点默认不注册；开着但没配齐时在这里就抛，进程起不来。
  controllers: [TrtcController, ...trtcLlmProxyControllers()],
  providers:   [TrtcService, TrtcSessionRegistry, TrtcLlmProxyService],
})
export class TrtcModule {}
