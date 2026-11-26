import * as migration_20261126_083607_initial from './20261126_083607_initial';
import * as migration_20261126_090425_insights_layout from './20261126_090425_insights_layout';

export const migrations = [
  {
    up: migration_20261126_083607_initial.up,
    down: migration_20261126_083607_initial.down,
    name: '20261126_083607_initial',
  },
  {
    up: migration_20261126_090425_insights_layout.up,
    down: migration_20261126_090425_insights_layout.down,
    name: '20261126_090425_insights_layout'
  },
];
