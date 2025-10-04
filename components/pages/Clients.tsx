import React, { useState, useMemo } from 'react';
import Table from '../ui/Table';
import { Client } from '../../types';
import Button from '../ui/Button';
import { useLanguage } from '../../hooks/useLanguage';

const mockClients: Client[] = [
  { id: '1', name: 'John Doe', accountNo: 'C-001', status: 'Active', office: 'Head Office', loanBalance: 5000, savingsBalance: 12000, joinedDate: '2022-01-15', riskLevel: 'Low' },
  { id: '2', name: 'Jane Smith', accountNo: 'C-002', status: 'Active', office: 'Branch A', loanBalance: 0, savingsBalance: 7500, joinedDate: '2021-11-20', riskLevel: 'Low' },
  { id: '3', name: 'Peter Jones', accountNo: 'C-003', status: 'Inactive', office: 'Branch B', loanBalance: 0, savingsBalance: 100, joinedDate: '2020-05-10', riskLevel: 'Medium' },
  { id: '4', name: 'Mary Williams', accountNo: 'C-004', status: 'Pending', office: 'Head Office', loanBalance: 0, savingsBalance: 0, joinedDate: '2023-10-20', riskLevel: 'High' },
  { id: '5', name: 'David Brown', accountNo: 'C-005', status: 'Active', office: 'Branch A', loanBalance: 15000, savingsBalance: 2500, joinedDate: '2022-08-01', riskLevel: 'Medium' },
];

const Clients: React.FC = () => {
    const { t } = useLanguage();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [officeFilter, setOfficeFilter] = useState('All');

    const offices = useMemo(() => ['All', ...Array.from(new Set(mockClients.map(c => c.office)))], []);
    const statuses = useMemo(() => ['All', 'Active', 'Inactive', 'Pending'], []);

    const filteredClients = useMemo(() => {
        return mockClients.filter(client => {
            const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'All' || client.status === statusFilter;
            const matchesOffice = officeFilter === 'All' || client.office === officeFilter;
            return matchesSearch && matchesStatus && matchesOffice;
        });
    }, [searchTerm, statusFilter, officeFilter]);

    const columns = [
        { Header: t('clients.name'), accessor: 'name' },
        { Header: t('clients.accountNo'), accessor: 'accountNo' },
        { Header: t('clients.status'), accessor: 'status' },
        { Header: t('clients.office'), accessor: 'office' },
        { Header: t('clients.loanBalance'), accessor: 'loanBalance', isNumeric: true },
        { Header: t('clients.savingsBalance'), accessor: 'savingsBalance', isNumeric: true },
        { 
            Header: t('actions'), 
            accessor: 'actions',
            Cell: () => (
                <div className="space-x-2">
                    <Button size="sm" variant="secondary">{t('view')}</Button>
                    <Button size="sm">{t('edit')}</Button>
                </div>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-dark-gray dark:text-dark-text">{t('clients.title')}</h1>
                <Button>{t('clients.create')}</Button>
            </div>

            <div className="bg-white dark:bg-dark-surface p-4 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                        type="text"
                        placeholder={t('search')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white dark:bg-gray-700 dark:text-dark-text"
                    />
                     <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white dark:bg-gray-700 dark:text-dark-text"
                    >
                        {statuses.map(status => (
                            <option key={status} value={status}>{status === 'All' ? t('clients.allStatuses') : status}</option>
                        ))}
                    </select>
                    <select
                        value={officeFilter}
                        onChange={(e) => setOfficeFilter(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white dark:bg-gray-700 dark:text-dark-text"
                    >
                        {offices.map(office => (
                           <option key={office} value={office}>{office === 'All' ? t('clients.allOffices') : office}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="bg-white dark:bg-dark-surface p-6 rounded-lg shadow-md">
                <Table columns={columns} data={filteredClients} />
            </div>
        </div>
    );
};

export default Clients;