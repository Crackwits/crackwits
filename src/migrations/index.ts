import * as migration_20261126_083607_initial from './20261126_083607_initial';
import * as migration_20261126_090425_insights_layout from './20261126_090425_insights_layout';
import * as migration_20261126_101845_brief_form_status_texts from './20261126_101845_brief_form_status_texts';
import * as migration_20261126_103156_brief_attribution from './20261126_103156_brief_attribution';

export const migrations = [
  {
    up: migration_20261126_083607_initial.up,
    down: migration_20261126_083607_initial.down,
    name: '20261126_083607_initial',
  },
  {
    up: migration_20261126_090425_insights_layout.up,
    down: migration_20261126_090425_insights_layout.down,
    name: '20261126_090425_insights_layout',
  },
  {
    up: migration_20261126_101845_brief_form_status_texts.up,
    down: migration_20261126_101845_brief_form_status_texts.down,
    name: '20261126_101845_brief_form_status_texts',
  },
  {
    up: migration_20261126_103156_brief_attribution.up,
    down: migration_20261126_103156_brief_attribution.down,
    name: '20261126_103156_brief_attribution'
  },
];
