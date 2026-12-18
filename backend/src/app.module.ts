import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { PatrulleroModule } from './patrulleros/patrullero.module.js';
import { GrupoModule } from './grupos/grupo.module.js';
import { CicloLectivoModule } from './ciclo-lectivo/ciclo-lectivo.module.js';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { createAuth } from './utils/auth.js'; 
import { CuotaModule } from './cuota/cuota.module.js';
import { InvitationModule } from './invitation/invitation.module.js';
import { PagoModule } from './pago/pago.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'economiaCateApp',
    }),
    PrismaModule,
    PatrulleroModule,
    GrupoModule,
    CicloLectivoModule,
    AuthModule.forRootAsync({
      inject: [PrismaService],            
      useFactory: (prisma: PrismaService) => ({ auth: createAuth(prisma) }),
    }),
    CuotaModule,
    InvitationModule,
    PagoModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
