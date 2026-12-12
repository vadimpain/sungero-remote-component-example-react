import * as React from 'react';
import {
  ControlUpdateHandler,
  IRemoteComponentContext,
  IRemoteComponentCoverApi
} from '@directum/sungero-remote-component-types';
import { useTranslation } from 'react-i18next';

import '../../../i18n';

import myTeamData from './my-team-data.json';
import MyTeamView from './my-team-view';
import { IMyTeamData } from './types';

const DEFAULT_CULTURE = 'en';
const data: IMyTeamData = myTeamData;

interface IProps {
  initialContext: IRemoteComponentContext;
  api: IRemoteComponentCoverApi;
}

/**
 * Контрол сводной информации по команде.
 * Данные пока берутся из локального JSON — заглушки внешней системы.
 */
const MyTeam: React.FC<IProps> = ({ initialContext, api }) => {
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

  return <MyTeamView data={data} theme={context.theme} />;
};

export default MyTeam;
