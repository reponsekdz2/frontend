import React from 'react';

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  icon: React.ReactNode;
}

export interface ChartData {
  name: string;
  value: number;
  fill?: string;
}

export interface Insight {
  id: string;
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  description: string;
  icon: React.ReactNode;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'Credit' | 'Debit';
  account: string;
}

export interface Client {
  id: string;
  name: string;
  accountNo: string;
  status: 'Active' | 'Inactive' | 'Pending';
  office: string;
  loanBalance: number;
  savingsBalance: number;
  joinedDate: string;
  riskLevel: 'Low' | 'Medium' | 'High';
}

export interface Loan {
  id: string;
  clientName: string;
  accountNo: string;
  product: string;
  status: 'Active' | 'Pending Approval' | 'Closed';
  principal: number;
  disbursedDate: string;
}

export interface Savings {
  id: string;
  clientName: string;
  accountNo: string;
  product: string;
  status: 'Active' | 'Closed';
  balance: number;
  openedDate: string;
}
