import React from 'react';
import { RightOutlined, SwapOutlined, TeamOutlined, UserDeleteOutlined } from '@ant-design/icons';
import { Theme } from '@directum/sungero-remote-component-types';
import { theme as antdTheme, Avatar, Card, ConfigProvider, Flex, List, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import { IMyTeamData } from './types';
import styles from './my-team-view.module.css';

// TODO: укажите реальный адрес страницы команды.
export const TEAM_PAGE_URL = 'https://example.com/team';

interface IProps {
  data: IMyTeamData;
  theme: Theme;
  /** Показывать заголовок карточки. В общем виджете он скрывается, т.к. заголовок уже есть снаружи. */
  showTitle?: boolean;
}

interface ITeamListItem {
  key: string;
  icon: React.ReactNode;
  name: string;
  count: number;
  color: string;
}

const MyTeamView: React.FC<IProps> = ({ data, theme, showTitle = true }) => {
  const { t } = useTranslation();
  const algorithm = theme === Theme.Default ? antdTheme.defaultAlgorithm : antdTheme.darkAlgorithm;

  const items: ITeamListItem[] = [
    {
      key: 'employees',
      icon: <TeamOutlined />,
      name: t('myTeam.items.employees'),
      count: data.employees,
      color: 'var(--theme_primary, #0054a0)'
    },
    {
      key: 'absences',
      icon: <UserDeleteOutlined />,
      name: t('myTeam.items.absencesToday'),
      count: data.absencesToday,
      color: '#d46b08'
    },
    {
      key: 'changes',
      icon: <SwapOutlined />,
      name: t('myTeam.items.teamChanges'),
      count: data.teamChanges,
      color: '#722ed1'
    }
  ];

  return (
    <ConfigProvider
      theme={{
        algorithm,
        token: {
          fontFamily: 'var(--theme_font-family, -apple-system, "Segoe UI", sans-serif)',
          colorLink: 'var(--theme_text-primary, #121416)',
          colorLinkHover: 'var(--theme_text-primary, #121416)',
          colorLinkActive: 'var(--theme_text-primary, #121416)'
        }
      }}
    >
      <Card
        className={styles.widget}
        style={{
          width: '100%',
          maxWidth: 360,
          borderColor: 'var(--theme_border-color-dark, #d9d9de)',
          borderRadius: 4,
          backgroundColor: 'var(--theme_hover, #f7f7f8)'
        }}
        styles={{ body: { padding: '14px 16px' } }}
      >
        <Flex vertical={true} gap={12}>
          <Flex vertical={true} gap={2}>
            {showTitle ? (
              <Typography.Link
                href={TEAM_PAGE_URL}
                target='_blank'
                rel='noopener noreferrer'
                style={{
                  fontSize: 'var(--theme_font-size-xl, 18px)',
                  fontWeight: 'var(--theme_font-weight-bold, 600)',
                  lineHeight: 1.3
                }}
              >
                {t('myTeam.title')}
                <RightOutlined className={styles.arrow} />
              </Typography.Link>
            ) : null}
            <Typography.Text type='secondary' className={styles.subtitle}>
              {t('myTeam.subtitle')}
            </Typography.Text>
          </Flex>
          <List
            dataSource={items}
            split={false}
            renderItem={item => (
              <List.Item className={styles.item}>
                <Flex align='center' gap={8}>
                  <Avatar
                    size={28}
                    icon={item.icon}
                    style={{ flex: '0 0 auto', backgroundColor: item.color }}
                  />
                  <Typography.Text className={styles.itemName}>{item.name}</Typography.Text>
                </Flex>
                <Typography.Text strong={true} className={styles.itemCount}>
                  {item.count}
                </Typography.Text>
              </List.Item>
            )}
          />
        </Flex>
      </Card>
    </ConfigProvider>
  );
};

export default MyTeamView;
