export type AbsenceReasonCode = 'sickLeave' | 'vacation';

export interface IAbsenceReason {
  code: AbsenceReasonCode;
  count: number;
}

export interface IAbsentEmployeesData {
  total: number;
  reasons: IAbsenceReason[];
}
