
export enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
  MANAGER = 'MANAGER',
  ADMIN = 'ADMIN'
}

export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REFUSED = 'REFUSED'
}

export enum LeaveType {
  VACATION = 'Paid Vacation',
  SICK = 'Sick Leave',
  PERSONAL = 'Personal Leave',
  REMOTE = 'Remote Work',
  UNPAID = 'Unpaid Leave'
}

export interface LeaveRequest {
  id: string;
  employeeName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  duration: number;
  status: LeaveStatus;
  description?: string;
  conflict?: string;
  avatarUrl?: string;
}

export interface User {
  name: string;
  role: UserRole;
  avatar: string;
  balances: {
    annual: number;
    sick: number;
    compensatory: number;
  };
}
