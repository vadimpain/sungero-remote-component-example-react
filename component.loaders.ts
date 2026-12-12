import { IRemoteControlLoader } from '@directum/sungero-remote-component-types';

import * as AbsentEmployeesCoverLoader from './src/loaders/absent-employees-cover-loader';
import * as ActionPanelCoverLoader from './src/loaders/actions-panel-cover-loader';
import * as CardApiDemoCardLoader from './src/loaders/card-api-demo-card-loader';
import * as CoverApiDemoCoverLoader from './src/loaders/cover-api-demo-cover-loader';
import * as EmployeesCountCoverLoader from './src/loaders/employees-count-cover-loader';
import * as GanttCoverLoader from './src/loaders/gantt-cover-loader';
import * as MyTeamCoverLoader from './src/loaders/my-team-cover-loader';
import * as MyTeamDashboardCoverLoader from './src/loaders/my-team-dashboard-cover-loader';
import * as OnTimeTrainingCoverLoader from './src/loaders/on-time-training-cover-loader';
import * as PerformedWorkDetailsGridCardLoader from './src/loaders/performed-work-details-grid-card-loader';
import * as RecruitmentCoverLoader from './src/loaders/recruitment-cover-loader';
import * as StringControlCardLoader from './src/loaders/string-control-card-loader';

// Загрузчики контролов компонента.
const loaders: Record<string, IRemoteControlLoader> = {
  'actions-panel-cover-loader': ActionPanelCoverLoader,
  'absent-employees-cover-loader': AbsentEmployeesCoverLoader,
  'card-api-demo-card-loader': CardApiDemoCardLoader,
  'cover-api-demo-cover-loader': CoverApiDemoCoverLoader,
  'employees-count-cover-loader': EmployeesCountCoverLoader,
  'gantt-cover-loader': GanttCoverLoader,
  'my-team-cover-loader': MyTeamCoverLoader,
  'my-team-dashboard-cover-loader': MyTeamDashboardCoverLoader,
  'on-time-training-cover-loader': OnTimeTrainingCoverLoader,
  'performed-work-details-grid-card-loader': PerformedWorkDetailsGridCardLoader,
  'recruitment-cover-loader': RecruitmentCoverLoader,
  'string-control-card-loader': StringControlCardLoader
};

export default loaders;
