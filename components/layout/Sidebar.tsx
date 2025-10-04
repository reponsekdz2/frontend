import React from 'react';
import { NavLink } from 'react-router-dom';
import { BanknotesIcon, BuildingLibraryIcon, ChartPieIcon, Cog6ToothIcon, DocumentChartBarIcon, UserGroupIcon, UsersIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '../../hooks/useLanguage';

const Sidebar: React.FC = () => {
  const { t } = useLanguage();
  
  const navigation = [
    { name: t('sidebar.dashboard'), href: '/dashboard', icon: ChartPieIcon },
    { name: t('sidebar.clients'), href: '/clients', icon: UserGroupIcon },
    { name: t('sidebar.loans'), href: '/loans', icon: BanknotesIcon },
    { name: t('sidebar.savings'), href: '/savings', icon: BuildingLibraryIcon },
    { name: t('sidebar.accounting'), href: '/accounting', icon: DocumentChartBarIcon },
    { name: t('sidebar.reports'), href: '/reports', icon: DocumentChartBarIcon },
    { name: t('sidebar.users'), href: '/users', icon: UsersIcon },
  ];

  return (
    <div className="hidden md:flex md:flex-shrink-0">
      <div className="flex flex-col w-64">
        <div className="flex items-center h-16 flex-shrink-0 px-4 bg-primary">
           <BuildingLibraryIcon className="h-8 w-8 text-white" />
          <span className="text-white text-2xl font-semibold ml-2">Fineract</span>
        </div>
        <div className="flex-1 flex flex-col overflow-y-auto bg-dark-gray dark:bg-dark-surface">
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-gray-300 hover:bg-gray-700 hover:text-white dark:text-dark-text-secondary dark:hover:bg-gray-700'
                  }`
                }
              >
                <item.icon className="mr-3 flex-shrink-0 h-6 w-6" aria-hidden="true" />
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;