import React from 'react';
import Card from '../ui/Card';
import { DocumentChartBarIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../../hooks/useLanguage';

const reports = [
    "Client Listing",
    "Loan Portfolio",
    "Savings Portfolio",
    "General Ledger Report",
    "Trial Balance",
    "Income Statement",
    "Balance Sheet",
    "Expected Payments"
];

const Reports: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold text-dark-gray dark:text-dark-text">{t('reports.title')}</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {reports.map(report => (
                <div key={report} className="bg-white dark:bg-dark-surface p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer flex items-center space-x-4">
                    <DocumentChartBarIcon className="h-8 w-8 text-primary" />
                    <span className="font-semibold text-dark-gray dark:text-dark-text">{report}</span>
                </div>
            ))}
        </div>
    </div>
  );
};

export default Reports;