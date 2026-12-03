#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/05ca9682fe09750e8da5157537d45ef09c64e7dfc844b5843910dcdf94ee8cec/contract';
import startContract from '../../snapshots/05ca9682fe09750e8da5157537d45ef09c64e7dfc844b5843910dcdf94ee8cec/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/c6b623eddce8c25489bb56220462f7dd9b6b302a0dcc8115a5b5bc650ca3c630/contract';
import endContract from '../../snapshots/c6b623eddce8c25489bb56220462f7dd9b6b302a0dcc8115a5b5bc650ca3c630/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'CicloLectivo',
        constraint: 'CicloLectivo_numero_key',
      }),
      this.dropColumn({ schema: 'public', table: 'CicloLectivo', column: 'numero' }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'CicloLectivo',
        column: 'anio',
        type: 'int4',
      }),
      this.addUnique({
        schema: 'public',
        table: 'CicloLectivo',
        constraint: 'CicloLectivo_anio_key',
        columns: ['anio'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
