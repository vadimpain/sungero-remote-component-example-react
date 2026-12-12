import * as React from 'react';
import {
  ControlUpdateHandler,
  IRemoteComponentContext,
  IRemoteComponentCoverApi
} from '@directum/sungero-remote-component-types';
import { useTranslation } from 'react-i18next';

import '../../../i18n';

import absentEmployeesData from './absent-employees-data.json';
import AbsentEmployeesView from './absent-employees-view';
import { IAbsentEmployeesData } from './types';

const DEFAULT_CULTURE = 'en';
const data = absentEmployeesData as IAbsentEmployeesData;

interface IProps {
  initialContext: IRemoteComponentContext;
  api: IRemoteComponentCoverApi;
}

/**
 * Контрол отсутствующих сегодня сотрудников.
 * Данные пока берутся из локального JSON — заглушки внешней системы.
 */
const AbsentEmployees: React.FC<IProps> = ({ initialContext, api }) => {
  const [context, setContext] = React.useState(initialContext);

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

  return <AbsentEmployeesView data={data} theme={context.theme} />;
};

export default AbsentEmployees;
