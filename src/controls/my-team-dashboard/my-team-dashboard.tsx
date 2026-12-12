import * as React from 'react';
import {
  ControlUpdateHandler,
  IRemoteComponentContext,
  IRemoteComponentCoverApi
} from '@directum/sungero-remote-component-types';
import { useTranslation } from 'react-i18next';

import '../../../i18n';

import absentEmployeesData from '../absent-employees/absent-employees-data.json';
import { IAbsentEmployeesData } from '../absent-employees/types';
import { fetchEmployeesCount } from '../employees-count/employees-count-service';
import myTeamData from '../my-team/my-team-data.json';
import { IMyTeamData } from '../my-team/types';
import onTimeTrainingData from '../on-time-training/on-time-training-data.json';
import { IOnTimeTrainingData } from '../on-time-training/types';
import recruitmentData from '../recruitment/recruitment-data.json';
import { IRecruitmentData } from '../recruitment/types';
import MyTeamDashboardView from './my-team-dashboard-view';

const DEFAULT_CULTURE = 'en';

const absentEmployees = absentEmployeesData as IAbsentEmployeesData;
const onTimeTraining: IOnTimeTrainingData = onTimeTrainingData;
const myTeam: IMyTeamData = myTeamData;
const recruitment: IRecruitmentData = recruitmentData;

interface IProps {
  initialContext: IRemoteComponentContext;
  api: IRemoteComponentCoverApi;
}

/**
 * Общий контрол «Моя команда»: объединяет компактные показатели и большие карточки.
 * Данные пока берутся из локальных JSON — заглушек внешней системы, кроме количества сотрудников.
 */
const MyTeamDashboard: React.FC<IProps> = ({ initialContext, api }) => {
  const [context, setContext] = React.useState(initialContext);
  const [employeesCount, setEmployeesCount] = React.useState<number | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);
  const [requestVersion, setRequestVersion] = React.useState(0);
  const loggerRef = React.useRef(context.logger);

  React.useEffect(() => {
    loggerRef.current = context.logger;
  }, [context.logger]);

  const currentCulture = context.currentCulture ?? DEFAULT_CULTURE;
  const { i18n } = useTranslation();
  React.useEffect(() => {
    i18n.changeLanguage(currentCulture);
  }, [currentCulture, i18n]);

  const handleControlUpdate: ControlUpdateHandler = React.useCallback(updatedContext => {
    setContext(updatedContext);
  }, []);
  React.useEffect(() => {
    api.onControlUpdate = handleControlUpdate;
    return () => {
      api.onControlUpdate = undefined;
    };
  }, [handleControlUpdate, api]);

  React.useEffect(() => {
    const controller = new AbortController();
    let isActualRequest = true;

    setIsLoading(true);
    setHasError(false);

    fetchEmployeesCount(controller.signal)
      .then(count => {
        if (!isActualRequest) return;
        setEmployeesCount(count);
        setIsLoading(false);
      })
      .catch((error: unknown) => {
        if (!isActualRequest || controller.signal.aborted) return;

        const requestError = error instanceof Error ? error : new Error(String(error));
        loggerRef.current.error(requestError, 'Failed to load employees from fakeApi');
        setHasError(true);
        setIsLoading(false);
      });

    return () => {
      isActualRequest = false;
      controller.abort();
    };
  }, [requestVersion]);

  const handleRetry = React.useCallback(() => {
    setRequestVersion(version => version + 1);
  }, []);

  return (
    <MyTeamDashboardView
      employeesCount={employeesCount}
      employeesLoading={isLoading}
      employeesError={hasError}
      absentEmployees={absentEmployees}
      onTimeTraining={onTimeTraining}
      myTeam={myTeam}
      recruitment={recruitment}
      theme={context.theme}
      onRetry={handleRetry}
    />
  );
};

export default MyTeamDashboard;
