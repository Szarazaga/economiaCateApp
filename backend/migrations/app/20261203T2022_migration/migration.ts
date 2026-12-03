#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/8b3a7981ee6f4aaf40687c2d2e4c9747111fed33846d29dad0739c56b0ae8e3f/contract';
import startContract from '../../snapshots/8b3a7981ee6f4aaf40687c2d2e4c9747111fed33846d29dad0739c56b0ae8e3f/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d3972586121ce58f2c5fabc88aedcf9a26937a14fb4558de15962d1e44ad2ed3/contract';
import endContract from '../../snapshots/d3972586121ce58f2c5fabc88aedcf9a26937a14fb4558de15962d1e44ad2ed3/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      ...this.renameColumn({ schema: 'public', table: 'Anio', column: 'anio', to: 'id' }),
      ...this.renameColumn({ schema: 'public', table: 'Cuota', column: 'id', to: 'anioId' }),
      this.dropConstraint({
        schema: 'public',
        table: 'DetalleDePago',
        constraint: 'DetalleDePago_cuotaMes_cuotaAño_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'Cuota',
        constraint: 'Cuota_pkey',
        kind: 'primaryKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'DetalleDePago',
        constraint: 'DetalleDePago_pkey',
        kind: 'primaryKey',
      }),
      this.dropColumn({ schema: 'public', table: 'DetalleDePago', column: 'detalleId' }),
      this.dropColumn({ schema: 'public', table: 'DetalleDePago', column: 'cuotaAnio' }),
      this.dropColumn({ schema: 'public', table: 'DetalleDePago', column: 'cuotaMes' }),
      this.addColumn({
        schema: 'public',
        table: 'Cuota',
        column: col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.addColumn({
        schema: 'public',
        table: 'DetalleDePago',
        column: col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
      }),
      this.setDefault({
        schema: 'public',
        table: 'Anio',
        column: col('id', 'int4', {
          default: fn(sql`autoincrement()`),
          codecRef: { codecId: 'pg/int4@1' },
        }),
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'Cuota',
        column: 'montoConHermanos',
        type: 'numeric(10,2)',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'Cuota',
        column: 'montoSinHermanos',
        type: 'numeric(10,2)',
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Anio',
        column: 'fechaFin',
        type: 'timestamptz(3)',
        temporaryDefault: sql`'epoch'`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Anio',
        column: 'fechaInicio',
        type: 'timestamptz(3)',
        temporaryDefault: sql`'epoch'`,
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'DetalleDePago',
        column: 'cuotaId',
        type: 'int4',
      }),
      this.addPrimaryKey({
        schema: 'public',
        table: 'Cuota',
        constraint: 'Cuota_pkey',
        columns: ['id'],
      }),
      this.addPrimaryKey({
        schema: 'public',
        table: 'DetalleDePago',
        constraint: 'DetalleDePago_pkey',
        columns: ['id'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Anio',
        constraint: 'Anio_numero_key',
        columns: ['numero'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Cuota',
        constraint: 'Cuota_anioId_mes_key',
        columns: ['anioId', 'mes'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Cuota',
        index: 'Cuota_anioId_idx_b4ceb51a',
        columns: ['anioId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'DetalleDePago',
        index: 'DetalleDePago_cuotaId_idx_6ad29cb4',
        columns: ['cuotaId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'DetalleDePago',
        index: 'DetalleDePago_pagoId_idx_4fe0f5a7',
        columns: ['pagoId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'DetalleDePago',
        foreignKey: {
          name: 'DetalleDePago_cuotaId_fkey',
          columns: ['cuotaId'],
          references: { schema: 'public', table: 'Cuota', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
