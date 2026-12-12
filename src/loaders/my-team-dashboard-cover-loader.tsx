import {
  ControlCleanupCallback,
  ILoaderArgs,
  IRemoteComponentCoverApi
} from '@directum/sungero-remote-component-types';
import { createRoot } from 'react-dom/client';

import MyTeamDashboard from '../controls/my-team-dashboard/my-team-dashboard';

export default (args: ILoaderArgs): Promise<ControlCleanupCallback> => {
  const root = createRoot(args.container);
  root.render(
    <MyTeamDashboard
      initialContext={args.initialContext}
      api={args.api as IRemoteComponentCoverApi}
    />
  );
  return Promise.resolve(() => root.unmount());
};
