import React from 'react';
import { TeamOutlined } from '@ant-design/icons';
import { Theme } from '@directum/sungero-remote-component-types';
import {
  theme as antdTheme,
  Avatar,
  Button,
  Card,
  ConfigProvider,
  Flex,
  Statistic,
  Typography
} from 'antd';
import { useTranslation } from 'react-i18next';

import styles from './employees-count-view.module.css';

interface IProps {
  count: number | null;
  isLoading: boolean;
  hasError: boolean;
  theme: Theme;
  onRetry(): void;
}

const EmployeesCountView: React.FC<IProps> = ({ count, isLoading, hasError, theme, onRetry }) => {
  const { t, i18n } = useTranslation();
  const algorithm = theme === Theme.Default ? antdTheme.defaultAlgorithm : antdTheme.darkAlgorithm;
  const hasValue = !isLoading && !hasError && count !== null;

  return (
    <ConfigProvider
      theme={{
        algorithm,
        token: {
          fontFamily: 'var(--theme_font-family, -apple-system, "Segoe UI", sans-serif)'
        }
      }}
    >
      <Card
        size='small'
        className={styles.widget}
        style={{
          width: 'fit-content',
          maxWidth: '100%',
          borderColor: 'var(--theme_border-color-dark, #d9d9de)',
          borderRadius: 4,
          backgroundColor: 'var(--theme_hover, #f7f7f8)'
        }}
        styles={{ body: { padding: '10px 14px' } }}
      >
        <Flex align='center' gap={12}>
          <Avatar
            size={40}
            icon={<TeamOutlined />}
            style={{
              flex: '0 0 auto',
              color: 'var(--theme_primary-contrast, #ffffff)',
              backgroundColor: 'var(--theme_primary, #0054a0)'
            }}
          />
          <Flex vertical={true} className={styles.info}>
            <Statistic
              title={<span className={styles.title}>{t('employeesCount.title')}</span>}
              value={hasValue ? count : '—'}
              loading={isLoading}
              formatter={value =>
                typeof value === 'number' ? value.toLocaleString(i18n.language) : value
              }
              valueStyle={{
                color: 'var(--theme_text-primary, #121416)',
                fontSize: 28,
                lineHeight: 1.1
              }}
            />
            {!isLoading && hasError ? (
              <Flex align='center' gap={4} className={styles.error}>
                <Typography.Text type='danger'>{t('employeesCount.error')}</Typography.Text>
                <Button type='link' size='small' className={styles.retry} onClick={onRetry}>
                  {t('employeesCount.retry')}
                </Button>
              </Flex>
            ) : null}
          </Flex>
        </Flex>
      </Card>
    </ConfigProvider>
  );
};

export default EmployeesCountView;
