import React from 'react';
import { UserDeleteOutlined } from '@ant-design/icons';
import { Theme } from '@directum/sungero-remote-component-types';
import { useTranslation } from 'react-i18next';

import MetricCard from '../../shared/components/metric-card';
import { IAbsentEmployeesData } from './types';

interface IProps {
  data: IAbsentEmployeesData;
  theme: Theme;
}

const AbsentEmployeesView: React.FC<IProps> = ({ data, theme }) => {
  const { t } = useTranslation();

  const reasons = data.reasons
    .map(reason => t(`absentEmployees.reasons.${reason.code}`, { count: reason.count }))
    .join(', ');

  return (
    <MetricCard
      icon={<UserDeleteOutlined />}
      value={data.total}
      title={t('absentEmployees.title')}
      description={reasons}
      theme={theme}
    />
  );
};

export default AbsentEmployeesView;
