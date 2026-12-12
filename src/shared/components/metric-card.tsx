import React from 'react';
import { Theme } from '@directum/sungero-remote-component-types';
import {
  theme as antdTheme,
  Avatar,
  Card,
  ConfigProvider,
  Flex,
  Statistic,
  Typography
} from 'antd';
import { useTranslation } from 'react-i18next';

import styles from './metric-card.module.css';

interface IProps {
  icon: React.ReactNode;
  value: number | string;
  suffix?: string;
  title: string;
  description?: string;
  theme: Theme;
}

/** Универсальная компактная карточка для отображения числового показателя. */
const MetricCard: React.FC<IProps> = ({ icon, value, suffix, title, description, theme }) => {
  const { i18n } = useTranslation();
  const algorithm = theme === Theme.Default ? antdTheme.defaultAlgorithm : antdTheme.darkAlgorithm;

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
            icon={icon}
            style={{
              flex: '0 0 auto',
              color: 'var(--theme_primary-contrast, #ffffff)',
              backgroundColor: 'var(--theme_primary, #0054a0)'
            }}
          />
          <Flex vertical={true} className={styles.info}>
            <Statistic
              value={value}
              suffix={suffix}
              formatter={statValue =>
                typeof statValue === 'number' ? statValue.toLocaleString(i18n.language) : statValue
              }
              valueStyle={{
                color: 'var(--theme_text-primary, #121416)',
                fontSize: 28,
                lineHeight: 1.1
              }}
            />
            <Typography.Text className={styles.title}>{title}</Typography.Text>
            {description ? (
              <Typography.Text className={styles.description}>{description}</Typography.Text>
            ) : null}
          </Flex>
        </Flex>
      </Card>
    </ConfigProvider>
  );
};

export default MetricCard;
