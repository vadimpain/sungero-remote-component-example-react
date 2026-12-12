import React from 'react';
import { useTranslation } from 'react-i18next';

import styles from './employees-count-view.module.css';

interface IProps {
  count: number | null;
  isLoading: boolean;
  hasError: boolean;
  onRetry(): void;
}

const EmployeesCountView: React.FC<IProps> = ({ count, isLoading, hasError, onRetry }) => {
  const { t, i18n } = useTranslation();

  let value = '—';
  if (isLoading) {
    value = '…';
  } else if (!hasError && count !== null) {
    value = count.toLocaleString(i18n.language);
  }

  return (
    <div className={styles.widget} aria-busy={isLoading ? 'true' : 'false'}>
      <div className={styles.icon} aria-hidden='true'>
        <svg viewBox='0 0 24 24' focusable='false'>
          <path d='M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z' />
        </svg>
      </div>
      <div className={styles.info} aria-live='polite'>
        <div className={styles.value}>{value}</div>
        <div className={styles.title}>{t('employeesCount.title')}</div>
        {isLoading ? <div className={styles.hint}>{t('employeesCount.loading')}</div> : null}
        {!isLoading && hasError ? (
          <div className={styles.error}>
            <span>{t('employeesCount.error')}</span>
            <button type='button' className={styles.retry} onClick={onRetry}>
              {t('employeesCount.retry')}
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default EmployeesCountView;
