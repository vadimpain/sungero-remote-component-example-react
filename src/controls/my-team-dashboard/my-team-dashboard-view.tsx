import React from 'react';
import { Theme } from '@directum/sungero-remote-component-types';
import { theme as antdTheme, ConfigProvider, Flex } from 'antd';

import AbsentEmployeesView from '../absent-employees/absent-employees-view';
import { IAbsentEmployeesData } from '../absent-employees/types';
import EmployeesCountView from '../employees-count/employees-count-view';
import MyTeamView from '../my-team/my-team-view';
import { IMyTeamData } from '../my-team/types';
import OnTimeTrainingView from '../on-time-training/on-time-training-view';
import { IOnTimeTrainingData } from '../on-time-training/types';
import RecruitmentView from '../recruitment/recruitment-view';
import { IRecruitmentData } from '../recruitment/types';
import styles from './my-team-dashboard-view.module.css';

interface IProps {
  employeesCount: number | null;
  employeesLoading: boolean;
  employeesError: boolean;
  absentEmployees: IAbsentEmployeesData;
  onTimeTraining: IOnTimeTrainingData;
  myTeam: IMyTeamData;
  recruitment: IRecruitmentData;
  theme: Theme;
  onRetry(): void;
}

/** Общий виджет «Моя команда»: три компактных показателя и две большие карточки. */
const MyTeamDashboardView: React.FC<IProps> = ({
  employeesCount,
  employeesLoading,
  employeesError,
  absentEmployees,
  onTimeTraining,
  myTeam,
  recruitment,
  theme,
  onRetry
}) => {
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
      <Flex vertical={true} gap={16} className={styles.widget}>
        <Flex wrap={true} gap={12} align='stretch'>
          <EmployeesCountView
            count={employeesCount}
            isLoading={employeesLoading}
            hasError={employeesError}
            theme={theme}
            onRetry={onRetry}
          />
          <AbsentEmployeesView data={absentEmployees} theme={theme} />
          <OnTimeTrainingView data={onTimeTraining} theme={theme} />
        </Flex>

        <Flex wrap={true} gap={12} align='flex-start'>
          <div className={styles.largeItem}>
            <MyTeamView data={myTeam} theme={theme} />
          </div>
          <div className={styles.largeItem}>
            <RecruitmentView data={recruitment} theme={theme} />
          </div>
        </Flex>
      </Flex>
    </ConfigProvider>
  );
};

export default MyTeamDashboardView;
