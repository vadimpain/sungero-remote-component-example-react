import {
  ControlCleanupCallback,
  ILoaderArgs,
  IRemoteComponentCoverApi
} from '@directum/sungero-remote-component-types';
import { createRoot } from 'react-dom/client';

import EmployeesCount from '../controls/employees-count/employees-count';

/**
 * Загрузчик контрола количества сотрудников для обложки модуля.
 * @param args Параметры загрузчика.
 */
export default (args: ILoaderArgs): Promise<ControlCleanupCallback> => {
  const root = createRoot(args.container);
  root.render(
    <EmployeesCount
      initialContext={args.initialContext}
      api={args.api as IRemoteComponentCoverApi}
    />
  );
  return Promise.resolve(() => root.unmount());
};
