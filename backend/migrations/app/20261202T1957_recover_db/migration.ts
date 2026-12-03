#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0c0734babd6eeb868fee1f281ca96963022475611560e9f170f465daa35f8599/contract';
import startContract from '../../snapshots/0c0734babd6eeb868fee1f281ca96963022475611560e9f170f465daa35f8599/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/8b3a7981ee6f4aaf40687c2d2e4c9747111fed33846d29dad0739c56b0ae8e3f/contract';
import endContract from '../../snapshots/8b3a7981ee6f4aaf40687c2d2e4c9747111fed33846d29dad0739c56b0ae8e3f/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createNativeEnumType({
        schema: 'public',
        typeName: 'TipoDePago',
        members: ['Efectivo', 'Transferencia'],
      }),
      this.createTable({
        schema: 'public',
        table: 'Anio',
        columns: [
          col('anio', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('numero', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['anio'], { name: 'Anio_pkey' })],
      }),
      this.createTable({
        schema: 'public',
        table: 'Cuota',
        columns: [
          col('id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('mes', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('montoConHermanos', 'float8', {
            notNull: true,
            codecRef: { codecId: 'pg/float8@1' },
          }),
          col('montoSinHermanos', 'float8', {
            notNull: true,
            codecRef: { codecId: 'pg/float8@1' },
          }),
        ],
        constraints: [primaryKey(['mes', 'id'], { name: 'Cuota_pkey' })],
      }),
      this.createTable({
        schema: 'public',
        table: 'DetalleDePago',
        columns: [
          col('cuotaAnio', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('cuotaMes', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('detalleId', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('montoAbonado', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('pagoId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['detalleId'], { name: 'DetalleDePago_pkey' })],
      }),
      this.createTable({
        schema: 'public',
        table: 'Grupo',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('nombre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'], { name: 'Grupo_pkey' })],
      }),
      this.createTable({
        schema: 'public',
        table: 'Pago',
        columns: [
          col('fecha', 'timestamp(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamp-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('montoTotal', 'float8', { notNull: true, codecRef: { codecId: 'pg/float8@1' } }),
          col('patrulleroId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('tipoDePago', '"TipoDePago"', {
            notNull: true,
            codecRef: { codecId: 'pg/enum@1', typeParams: { typeName: 'TipoDePago' } },
          }),
        ],
        constraints: [primaryKey(['id'], { name: 'Pago_pkey' })],
      }),
      this.createTable({
        schema: 'public',
        table: 'Patrullero',
        columns: [
          col('apellido', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('grupoId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('nombre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('tieneHermanos', 'bool', {
            notNull: true,
            default: lit(false),
            codecRef: { codecId: 'pg/bool@1' },
          }),
        ],
        constraints: [primaryKey(['id'], { name: 'Patrullero_pkey' })],
      }),
      this.createTable({
        schema: 'public',
        table: 'User',
        columns: [
          col('email', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'text', { codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'], { name: 'User_pkey' })],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Grupo',
        index: 'Grupo_nombre_key',
        columns: ['nombre'],
        extras: { unique: true },
      }),
      this.createIndex({
        schema: 'public',
        table: 'User',
        index: 'User_email_key',
        columns: ['email'],
        extras: { unique: true },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Cuota',
        foreignKey: {
          name: 'Cuota_añoId_fkey',
          columns: ['id'],
          references: { schema: 'public', table: 'Anio', columns: ['anio'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'DetalleDePago',
        foreignKey: {
          name: 'DetalleDePago_cuotaMes_cuotaAño_fkey',
          columns: ['cuotaMes', 'cuotaAnio'],
          references: { schema: 'public', table: 'Cuota', columns: ['mes', 'id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'DetalleDePago',
        foreignKey: {
          name: 'DetalleDePago_pagoId_fkey',
          columns: ['pagoId'],
          references: { schema: 'public', table: 'Pago', columns: ['id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Pago',
        foreignKey: {
          name: 'Pago_patrulleroId_fkey',
          columns: ['patrulleroId'],
          references: { schema: 'public', table: 'Patrullero', columns: ['id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Patrullero',
        foreignKey: {
          name: 'Patrullero_grupoId_fkey',
          columns: ['grupoId'],
          references: { schema: 'public', table: 'Grupo', columns: ['id'] },
          onDelete: 'cascade',
          onUpdate: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
