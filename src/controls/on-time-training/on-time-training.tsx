import * as React from 'react';
import {
  ControlUpdateHandler,
  IRemoteComponentContext,
  IRemoteComponentCoverApi
} from '@directum/sungero-remote-component-types';
import { useTranslation } from 'react-i18next';

import '../../../i18n';

import onTimeTrainingData from './on-time-training-data.json';
import OnTimeTrainingView from './on-time-training-view';
import { IOnTimeTrainingData } from './types';

const DEFAULT_CULTURE = 'en';
const data: IOnTimeTrainingData = onTimeTrainingData;

interface IProps {
  initialContext: IRemoteComponentContext;
  api: IRemoteComponentCoverApi;
}

/**
 * Контрол доли сотрудников, прошедших обучение в срок.
 * Данные пока берутся из локального JSON — заглушки внешней системы.
 */
const OnTimeTraining: React.FC<IProps> = ({ initialContext, api }) => {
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

  return <OnTimeTrainingView data={data} theme={context.theme} />;
};

export default OnTimeTraining;
