import React from 'react';
import Table from '../ui/Table';
import { Savings } from '../../types';
import Button from '../ui/Button';
import { useLanguage } from '../../hooks/useLanguage';

const mockSavings: Savings[] = [
    { id: 'S001', clientName: 'Jane Smith', accountNo: 'SV-001', product: 'Regular Savings', status: 'Active', balance: 7500, openedDate: '2021-11-20' },
    { id: 'S002', clientName: 'John Doe', accountNo: 'SV-002', product: 'Term Deposit', status: 'Active', balance: 12000, openedDate: '2022-02-10' },
    { id: 'S003', clientName: 'William Johnson', accountNo: 'SV-003', product: 'Youth Savings', status: 'Active', balance: 1250, openedDate: '2023-06-01' },
    { id: 'S004', clientName: 'Patricia Davis', accountNo: 'SV-004', product: 'Regular Savings', status: 'Closed', balance: 0, openedDate: '2020-09-18' },
];

const Savings: React.FC = () => {
    const { t } = useLanguage();
    
    const columns = [
        { Header: t('savings.clientName'), accessor: 'clientName' },
        { Header: t('savings.accountNo'), accessor: 'accountNo' },
        { Header: t('savings.product'), accessor: 'product' },
        { Header: t('savings.status'), accessor: 'status' },
        { Header: t('savings.balance'), accessor: 'balance', isNumeric: true },
        { Header: t('savings.openedDate'), accessor: 'openedDate' },
        { 
            Header: t('actions'), 
            accessor: 'actions',
            Cell: () => (
                <div className="space-x-2">
                    <Button size="sm" variant="secondary">{t('view')}</Button>
                    <Button size="sm">{t('manage')}</Button>
                </div>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-dark-gray dark:text-dark-text">{t('savings.title')}</h1>
                <Button>{t('savings.create')}</Button>
            </div>
            <div className="bg-white dark:bg-dark-surface p-6 rounded-lg shadow-md">
                <Table columns={columns} data={mockSavings} />
            </div>
        </div>
    );
};

export default Savings;