import React from 'react';
import { SafetyCertificateOutlined } from '@ant-design/icons';
import { Theme } from '@directum/sungero-remote-component-types';
import { useTranslation } from 'react-i18next';

import MetricCard from '../../shared/components/metric-card';
import { IOnTimeTrainingData } from './types';

interface IProps {
  data: IOnTimeTrainingData;
  theme: Theme;
}

const OnTimeTrainingView: React.FC<IProps> = ({ data, theme }) => {
  const { t } = useTranslation();
  const percent =
    data.totalEmployees > 0 ? Math.round((data.completedOnTime / data.totalEmployees) * 100) : 0;

  return (
    <MetricCard
      icon={<SafetyCertificateOutlined />}
      value={percent}
      suffix='%'
      title={t('onTimeTraining.title')}
      description={t('onTimeTraining.completed', {
        completed: data.completedOnTime,
        total: data.totalEmployees
      })}
      theme={theme}
    />
  );
};

export default OnTimeTrainingView;
