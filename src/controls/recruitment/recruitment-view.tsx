import React from 'react';
import {
  AuditOutlined,
  FileTextOutlined,
  RightOutlined,
  SolutionOutlined
} from '@ant-design/icons';
import { Theme } from '@directum/sungero-remote-component-types';
import { theme as antdTheme, Avatar, Card, ConfigProvider, Flex, List, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

import { IRecruitmentData } from './types';
import styles from './recruitment-view.module.css';

// TODO: укажите реальный адрес страницы подбора.
const RECRUITMENT_PAGE_URL = 'https://example.com/recruitment';

interface IProps {
  data: IRecruitmentData;
  theme: Theme;
}

interface IRecruitmentListItem {
  key: string;
  icon: React.ReactNode;
  name: string;
  count: number;
  color: string;
}

const RecruitmentView: React.FC<IProps> = ({ data, theme }) => {
  const { t } = useTranslation();
  const algorithm = theme === Theme.Default ? antdTheme.defaultAlgorithm : antdTheme.darkAlgorithm;

  const items: IRecruitmentListItem[] = [
    {
      key: 'openVacancies',
      icon: <SolutionOutlined />,
      name: t('recruitment.items.openVacancies'),
      count: data.openVacancies,
      color: 'var(--theme_primary, #0054a0)'
    },
    {
      key: 'recruitmentRequests',
      icon: <FileTextOutlined />,
      name: t('recruitment.items.recruitmentRequests'),
      count: data.recruitmentRequests,
      color: '#d46b08'
    },
    {
      key: 'pendingApproval',
      icon: <AuditOutlined />,
      name: t('recruitment.items.pendingApproval'),
      count: data.pendingApproval,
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
            <Typography.Link
              href={RECRUITMENT_PAGE_URL}
              target='_blank'
              rel='noopener noreferrer'
              style={{
                fontSize: 'var(--theme_font-size-xl, 18px)',
                fontWeight: 'var(--theme_font-weight-bold, 600)',
                lineHeight: 1.3
              }}
            >
              {t('recruitment.title')}
              <RightOutlined className={styles.arrow} />
            </Typography.Link>
            <Typography.Text type='secondary' className={styles.subtitle}>
              {t('recruitment.subtitle')}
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

export default RecruitmentView;
