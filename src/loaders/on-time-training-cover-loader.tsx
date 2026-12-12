import {
  ControlCleanupCallback,
  ILoaderArgs,
  IRemoteComponentCoverApi
} from '@directum/sungero-remote-component-types';
import { createRoot } from 'react-dom/client';

import OnTimeTraining from '../controls/on-time-training/on-time-training';

export default (args: ILoaderArgs): Promise<ControlCleanupCallback> => {
  const root = createRoot(args.container);
  root.render(
    <OnTimeTraining
      initialContext={args.initialContext}
      api={args.api as IRemoteComponentCoverApi}
    />
  );
  return Promise.resolve(() => root.unmount());
};
