import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { admin } from 'better-auth/plugins';
import { createAccessControl } from 'better-auth/plugins/access';
import { defaultStatements } from 'better-auth/plugins/admin/access';
import type { PrismaClient } from '../generated/prisma/client.js';

const statement = {
  ...defaultStatements, // user/session: para los endpoints de gestion del admin plugin
  cicloLectivo: ['create', 'read', 'update', 'delete'],
  cuota:        ['create', 'read', 'update', 'delete'],
  pago:         ['create', 'read', 'update', 'delete'],
  patrullero:   ['create', 'read', 'update', 'delete'],
  grupo:        ['create', 'read', 'update', 'delete'],
} as const;

const ac = createAccessControl(statement);

const delegado = ac.newRole({
  cicloLectivo: ['read'],
  cuota: ['read'],
  patrullero: ['create', 'read', 'update', 'delete'],
  grupo: ['create', 'read', 'update', 'delete'],
  pago: ['create','read', 'update'],
});

const vocal = ac.newRole({
  cicloLectivo: ['create', 'read', 'update', 'delete'],
  cuota: ['create', 'read', 'update', 'delete'],
  pago: ['create', 'read', 'update', 'delete'],
  patrullero: ['create', 'read', 'update'],
  grupo: ['create', 'read', 'update', 'delete'],
});

const adminRole = ac.newRole({
  user: defaultStatements.user,
  session: defaultStatements.session,
  cicloLectivo: ['create', 'read', 'update', 'delete'],
  cuota: ['create', 'read', 'update', 'delete'],
  pago: ['create', 'read', 'update', 'delete'],
  patrullero: ['create', 'read', 'update', 'delete'],
  grupo: ['create', 'read', 'update', 'delete'],
});

export const createAuth = (prisma: PrismaClient) =>
  betterAuth({
    database: prismaAdapter(prisma, { provider: 'postgresql' }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true, // nadie se registra solo; los usuarios los crea un admin
    },
    plugins: [
      admin({
        ac,
        defaultRole: 'delegado', // lo que recibe quien se registra
        adminRoles: ['admin'],   // quien puede usar los endpoints /admin/*
        roles: {
          admin: adminRole,
          vocal,
          delegado,
        },
      }),
    ],
  });

