import * as React from 'react';
import {
  ControlUpdateHandler,
  IRemoteComponentContext,
  IRemoteComponentCoverApi
} from '@directum/sungero-remote-component-types';
import { useTranslation } from 'react-i18next';

import '../../../i18n';

import { fetchEmployeesCount } from './employees-count-service';
import EmployeesCountView from './employees-count-view';

const DEFAULT_CULTURE = 'en';

interface IProps {
  initialContext: IRemoteComponentContext;
  api: IRemoteComponentCoverApi;
}

/**
 * Контрол количества сотрудников в компании.
 * Данные пока берутся из fakeApi — вместо него в дальнейшем будет использоваться внешняя система.
 */
const EmployeesCount: React.FC<IProps> = ({ initialContext, api }) => {
  // Используем контекст, полученный при загрузке контрола, в качестве начального.
  // После обновления контрола берем новый контекст.
  const [context, setContext] = React.useState(initialContext);
  const [count, setCount] = React.useState<number | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [hasError, setHasError] = React.useState(false);
  const [requestVersion, setRequestVersion] = React.useState(0);
  const loggerRef = React.useRef(context.logger);

  React.useEffect(() => {
    loggerRef.current = context.logger;
  }, [context.logger]);

  // Задаем локализацию внутри контрола в соответствии с локализацией в контексте.
  const currentCulture = context.currentCulture ?? DEFAULT_CULTURE;
  const { i18n } = useTranslation();
  React.useEffect(() => {
    i18n.changeLanguage(currentCulture);
  }, [currentCulture, i18n]);

  // Задаем обработчик события обновления контрола.
  const handleControlUpdate: ControlUpdateHandler = React.useCallback(updatedContext => {
    // Устанавливаем в state актуальный контекст.
    setContext(updatedContext);
  }, []);
  React.useEffect(() => {
    api.onControlUpdate = handleControlUpdate;
    return () => {
      api.onControlUpdate = undefined;
    };
  }, [handleControlUpdate, api]);

  // Загружаем данные о сотрудниках при монтировании и при повторной попытке.
  React.useEffect(() => {
    const controller = new AbortController();
    let isActualRequest = true;

    setIsLoading(true);
    setHasError(false);

    fetchEmployeesCount(controller.signal)
      .then(employeesCount => {
        if (!isActualRequest) return;
        setCount(employeesCount);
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
    <EmployeesCountView
      count={count}
      isLoading={isLoading}
      hasError={hasError}
      theme={context.theme}
      onRetry={handleRetry}
    />
  );
};

export default EmployeesCount;
