import React, { useState, useEffect } from 'react';
import { Achievement, ChartData, Insight, Transaction } from '../../types';
import Card from '../ui/Card';
import { UserGroupIcon, BanknotesIcon, BuildingLibraryIcon, ArrowsRightLeftIcon, ChevronUpIcon, PresentationChartLineIcon, ShieldCheckIcon, TrophyIcon, StarIcon, ScaleIcon, ArrowsUpDownIcon } from '@heroicons/react/24/outline';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Table from '../ui/Table';
import { useLanguage } from '../../hooks/useLanguage';
import { useTheme } from '../../hooks/useTheme';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';

const loanPortfolioData: ChartData[] = [
  { name: 'Jan', value: 2.1 }, { name: 'Feb', value: 2.2 }, { name: 'Mar', value: 2.4 },
  { name: 'Apr', value: 2.3 }, { name: 'May', value: 2.5 }, { name: 'Jun', value: 2.7 },
];

const clientSegmentationData: ChartData[] = [
    { name: 'Low Risk', value: 400, fill: '#4CAF50' },
    { name: 'Medium Risk', value: 300, fill: '#FFC107' },
    { name: 'High Risk', value: 120, fill: '#F44336' },
];

const recentTransactions: Transaction[] = [
  { id: '1', date: '2023-10-27', description: 'Loan Repayment', amount: 250.00, type: 'Credit', account: 'LN-00123' },
  { id: '2', date: '2023-10-27', description: 'Savings Deposit', amount: 500.00, type: 'Credit', account: 'SV-00456' },
  { id: '3', date: '2023-10-26', description: 'Fee Payment', amount: 15.00, type: 'Debit', account: 'LN-00123' },
  { id: '4', date: '2023-10-25', description: 'Loan Disbursement', amount: 5000.00, type: 'Debit', account: 'LN-00789' },
];

const Dashboard: React.FC = () => {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const mockInsights: Insight[] = [
    { id: '1', title: t('dashboard.repaymentRisk'), value: t('dashboard.riskValue'), change: t('dashboard.riskChange'), changeType: 'increase', description: t('dashboard.riskDescription'), icon: <ShieldCheckIcon className="h-8 w-8 text-accent" />},
    { id: '2', title: t('dashboard.savingsProjection'), value: t('dashboard.projectionValue'), change: t('dashboard.projectionChange'), changeType: 'increase', description: t('dashboard.projectionDescription'), icon: <PresentationChartLineIcon className="h-8 w-8 text-green-500" />},
  ];

  const mockAchievements: Achievement[] = [
      { id: '1', name: t('dashboard.onTimePayer'), description: t('dashboard.onTimePayerDesc'), unlocked: true, icon: <TrophyIcon className="h-6 w-6" /> },
      { id: '2', name: t('dashboard.superSaver'), description: t('dashboard.superSaverDesc'), unlocked: true, icon: <StarIcon className="h-6 w-6" /> },
      { id: '3', name: t('dashboard.clientChampion'), description: t('dashboard.clientChampionDesc'), unlocked: true, icon: <UserGroupIcon className="h-6 w-6" /> },
      { id: '4', name: t('dashboard.loanMaster'), description: t('dashboard.loanMasterDesc'), unlocked: false, icon: <ScaleIcon className="h-6 w-6" /> },
  ];
  
  const tickColor = theme === 'dark' ? '#F9FAFB' : '#374151';

  const transactionColumns = [
    { Header: t('dashboard.txDate'), accessor: 'date' }, { Header: t('dashboard.txDescription'), accessor: 'description' },
    { Header: t('dashboard.txAccount'), accessor: 'account' }, { Header: t('dashboard.txType'), accessor: 'type' },
    { Header: t('dashboard.txAmount'), accessor: 'amount', isNumeric: true },
  ];

  const defaultSectionsOrder = ['keyMetrics', 'aiInsights', 'portfolioGrowth', 'achievements', 'recentTransactions'];
  
  const [sectionOrder, setSectionOrder] = useState<string[]>(() => {
      const savedOrder = localStorage.getItem('dashboardSectionOrder');
      return savedOrder ? JSON.parse(savedOrder) : defaultSectionsOrder;
  });

  useEffect(() => {
      localStorage.setItem('dashboardSectionOrder', JSON.stringify(sectionOrder));
  }, [sectionOrder]);

  const onDragEnd = (result: DropResult) => {
      if (!result.destination) return;
      const items = Array.from(sectionOrder);
      const [reorderedItem] = items.splice(result.source.index, 1);
      items.splice(result.destination.index, 0, reorderedItem);
      setSectionOrder(items);
  };
  
  const sections: { [key: string]: { title: string; component: React.ReactNode } } = {
    keyMetrics: {
        title: t('dashboard.keyMetrics'),
        component: (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <Card title={t('dashboard.totalClients')} value="1,250" icon={<UserGroupIcon className="h-8 w-8 text-primary" />} />
                <Card title={t('dashboard.activeLoans')} value="$ 2.5M" icon={<BanknotesIcon className="h-8 w-8 text-primary" />} />
                <Card title={t('dashboard.totalSavings')} value="$ 10.2M" icon={<BuildingLibraryIcon className="h-8 w-8 text-primary" />} />
                <Card title={t('dashboard.todaysTransactions')} value="42" icon={<ArrowsRightLeftIcon className="h-8 w-8 text-primary" />} />
            </div>
        )
    },
    aiInsights: {
        title: t('dashboard.aiInsights'),
        component: (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mockInsights.map(insight => (
                        <div key={insight.id} className="bg-light-gray dark:bg-dark-bg p-6 rounded-lg border border-gray-200 dark:border-gray-700 flex flex-col justify-between">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="font-semibold text-dark-gray dark:text-dark-text">{insight.title}</p>
                                    <p className="text-2xl font-bold text-dark-gray dark:text-dark-text mt-1">{insight.value}</p>
                                </div>
                                {insight.icon}
                            </div>
                            <div className="mt-4">
                                <p className={`text-sm font-medium ${insight.changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>{insight.change}</p>
                                <p className="text-sm text-medium-gray dark:text-dark-text-secondary mt-1">{insight.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="bg-light-gray dark:bg-dark-bg p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-dark-gray dark:text-dark-text mb-4">{t('dashboard.clientSegmentation')}</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie data={clientSegmentationData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                {clientSegmentationData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                            </Pie>
                            <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#1F2937' : '#FFFFFF' }}/>
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        )
    },
    portfolioGrowth: {
        title: t('dashboard.loanPortfolioGrowth'),
        component: (
             <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={loanPortfolioData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#E5E7EB'} />
                        <XAxis dataKey="name" tick={{ fill: tickColor }} />
                        <YAxis tick={{ fill: tickColor }} unit="M" />
                        <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#1F2937' : '#FFFFFF', border: `1px solid ${theme === 'dark' ? '#374151' : '#E5E7EB'}` }}/>
                        <Legend />
                        <Line type="monotone" dataKey="value" name="Portfolio Value ($M)" stroke="#1E88E5" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        )
    },
    achievements: {
        title: t('dashboard.branchAchievements'),
        component: (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockAchievements.map(ach => (
                  <div key={ach.id} className={`p-4 rounded-lg flex items-center space-x-4 border ${ach.unlocked ? 'bg-amber-50 dark:bg-amber-900/30 border-secondary' : 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700'}`}>
                      <div className={`p-2 rounded-full ${ach.unlocked ? 'text-secondary' : 'text-gray-400 dark:text-gray-500'}`}>
                          {ach.icon}
                      </div>
                      <div>
                          <p className={`font-semibold ${ach.unlocked ? 'text-dark-gray dark:text-dark-text' : 'text-gray-500'}`}>{ach.name}</p>
                          <p className="text-xs text-medium-gray dark:text-dark-text-secondary">{ach.description}</p>
                      </div>
                  </div>
              ))}
          </div>
        )
    },
    recentTransactions: {
        title: t('dashboard.recentTransactions'),
        component: <Table columns={transactionColumns} data={recentTransactions} />
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-dark-gray dark:text-dark-text">{t('dashboard.title')}</h1>
      
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="dashboard-sections">
            {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-8">
                    {sectionOrder.map((sectionKey, index) => {
                        const section = sections[sectionKey];
                        if (!section) return null;
                        return (
                            <Draggable key={sectionKey} draggableId={sectionKey} index={index}>
                                {(provided, snapshot) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        className={`bg-white dark:bg-dark-surface rounded-lg shadow-md transition-shadow ${snapshot.isDragging ? 'shadow-2xl' : ''}`}
                                    >
                                        <div {...provided.dragHandleProps} className="flex justify-between items-center p-4 cursor-grab">
                                            <h2 className="text-xl font-semibold text-dark-gray dark:text-dark-text">{section.title}</h2>
                                            <ArrowsUpDownIcon className="w-6 h-6 text-medium-gray dark:text-dark-text-secondary" />
                                        </div>
                                        <div className="p-6 pt-0">{section.component}</div>
                                    </div>
                                )}
                            </Draggable>
                        );
                    })}
                    {provided.placeholder}
                </div>
            )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default Dashboard;
