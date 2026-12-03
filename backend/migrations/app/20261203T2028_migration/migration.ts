#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/05ca9682fe09750e8da5157537d45ef09c64e7dfc844b5843910dcdf94ee8cec/contract';
import endContract from '../../snapshots/05ca9682fe09750e8da5157537d45ef09c64e7dfc844b5843910dcdf94ee8cec/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d3972586121ce58f2c5fabc88aedcf9a26937a14fb4558de15962d1e44ad2ed3/contract';
import startContract from '../../snapshots/d3972586121ce58f2c5fabc88aedcf9a26937a14fb4558de15962d1e44ad2ed3/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'Cuota',
        constraint: 'Cuota_anioId_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'DetalleDePago',
        constraint: 'DetalleDePago_pagoId_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({ schema: 'public', table: 'Cuota', constraint: 'Cuota_anioId_mes_key' }),
      this.dropTable({ schema: 'public', table: 'Anio' }),
      this.dropIndex({ schema: 'public', table: 'Cuota', index: 'Cuota_anioId_idx_b4ceb51a' }),
      this.dropColumn({ schema: 'public', table: 'Cuota', column: 'anioId' }),
      this.createTable({
        schema: 'public',
        table: 'CicloLectivo',
        columns: [
          col('fechaFin', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('fechaInicio', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('numero', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'DetalleDePago',
        column: 'montoAbonado',
        type: 'numeric(10,2)',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'Pago',
        column: 'montoTotal',
        type: 'numeric(10,2)',
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'Cuota',
        column: 'cicloLectivoId',
        type: 'int4',
      }),
      this.addUnique({
        schema: 'public',
        table: 'CicloLectivo',
        constraint: 'CicloLectivo_numero_key',
        columns: ['numero'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Cuota',
        constraint: 'Cuota_cicloLectivoId_mes_key',
        columns: ['cicloLectivoId', 'mes'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Cuota',
        index: 'Cuota_cicloLectivoId_idx_c9027949',
        columns: ['cicloLectivoId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Cuota',
        foreignKey: {
          name: 'Cuota_cicloLectivoId_fkey',
          columns: ['cicloLectivoId'],
          references: { schema: 'public', table: 'CicloLectivo', columns: ['id'] },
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
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
