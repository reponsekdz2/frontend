import React from 'react';
import Table from '../ui/Table';
import { Loan } from '../../types';
import Button from '../ui/Button';
import { useLanguage } from '../../hooks/useLanguage';

const mockLoans: Loan[] = [
    { id: 'L001', clientName: 'John Doe', accountNo: 'LN-001', product: 'Business Loan', status: 'Active', principal: 10000, disbursedDate: '2023-01-15' },
    { id: 'L002', clientName: 'Emily Clark', accountNo: 'LN-002', product: 'Personal Loan', status: 'Active', principal: 5000, disbursedDate: '2023-03-22' },
    { id: 'L003', clientName: 'Robert Brown', accountNo: 'LN-003', product: 'Mortgage', status: 'Pending Approval', principal: 150000, disbursedDate: '2023-05-10' },
    { id: 'L004', clientName: 'Sarah Miller', accountNo: 'LN-004', product: 'Car Loan', status: 'Closed', principal: 25000, disbursedDate: '2022-08-01' },
];

const Loans: React.FC = () => {
    const { t } = useLanguage();
    
    const columns = [
        { Header: t('loans.clientName'), accessor: 'clientName' },
        { Header: t('loans.accountNo'), accessor: 'accountNo' },
        { Header: t('loans.product'), accessor: 'product' },
        { Header: t('loans.status'), accessor: 'status' },
        { Header: t('loans.principal'), accessor: 'principal', isNumeric: true },
        { Header: t('loans.disbursedDate'), accessor: 'disbursedDate' },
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
                <h1 className="text-3xl font-bold text-dark-gray dark:text-dark-text">{t('loans.title')}</h1>
                <Button>{t('loans.create')}</Button>
            </div>
            <div className="bg-white dark:bg-dark-surface p-6 rounded-lg shadow-md">
                <Table columns={columns} data={mockLoans} />
            </div>
        </div>
    );
};

export default Loans;