import React, { useState } from 'react';
import { BellIcon, UserCircleIcon, ArrowRightOnRectangleIcon, SunIcon, MoonIcon, LanguageIcon, PlusCircleIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { useLanguage } from '../../hooks/useLanguage';
import Button from '../ui/Button';
import { AppNotification } from '../../types';

const Header: React.FC = () => {
  const { logout, tenant } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);

  const [notifications, setNotifications] = useState<AppNotification[]>([
      { id: '1', title: t('header.notif1Title'), description: t('header.notif1Desc'), time: '5m ago', read: false, icon: <CheckCircleIcon className="h-6 w-6 text-primary" />, action: { label: t('view'), onClick: () => alert('Viewing Loan...') } },
      { id: '2', title: t('header.notif2Title'), description: t('header.notif2Desc'), time: '2h ago', read: false, icon: <UserCircleIcon className="h-6 w-6 text-secondary" />},
      { id: '3', title: t('header.notif3Title'), description: t('header.notif3Desc'), time: '1d ago', read: true, icon: <ArrowRightOnRectangleIcon className="h-6 w-6 text-medium-gray" /> },
  ]);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
      setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <header className="w-full bg-white dark:bg-dark-surface shadow-sm">
      <div className="relative z-20 flex-shrink-0 flex h-16">
        <div className="flex-1 px-4 flex justify-between sm:px-6 lg:px-8">
          <div className="flex items-center">
            {/* Quick Actions */}
            <div className="relative">
              <button
                onClick={() => setQuickActionsOpen(!quickActionsOpen)}
                type="button"
                className="mr-4 p-1 rounded-full text-medium-gray dark:text-dark-text-secondary hover:text-dark-gray dark:hover:text-dark-text focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
              >
                <span className="sr-only">{t('header.quickActions')}</span>
                <PlusCircleIcon className="h-6 w-6" aria-hidden="true" />
              </button>
              {quickActionsOpen && (
                 <div className="origin-top-left absolute left-0 mt-2 w-56 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5">
                    <a href="#/clients" onClick={() => setQuickActionsOpen(false)} className="block px-4 py-2 text-sm text-dark-gray dark:text-dark-text hover:bg-gray-100 dark:hover:bg-gray-700">{t('clients.create')}</a>
                    <a href="#/loans" onClick={() => setQuickActionsOpen(false)} className="block px-4 py-2 text-sm text-dark-gray dark:text-dark-text hover:bg-gray-100 dark:hover:bg-gray-700">{t('loans.create')}</a>
                    <a href="#/savings" onClick={() => setQuickActionsOpen(false)} className="block px-4 py-2 text-sm text-dark-gray dark:text-dark-text hover:bg-gray-100 dark:hover:bg-gray-700">{t('savings.create')}</a>
                 </div>
              )}
            </div>
            <h1 className="text-xl font-semibold text-dark-gray dark:text-dark-text">
              {t('header.tenant')}: <span className="text-primary font-bold">{tenant || 'default'}</span>
            </h1>
          </div>
          <div className="ml-4 flex items-center md:ml-6 space-x-4">
             <button
              onClick={toggleTheme}
              type="button"
              className="p-1 rounded-full text-medium-gray dark:text-dark-text-secondary hover:text-dark-gray dark:hover:text-dark-text focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
            >
              <span className="sr-only">{t('header.toggleTheme')}</span>
              {theme === 'light' ? (
                <MoonIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <SunIcon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
            
            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                className="p-1 rounded-full text-medium-gray dark:text-dark-text-secondary hover:text-dark-gray dark:hover:text-dark-text focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              >
                <span className="sr-only">{t('header.changeLanguage')}</span>
                <LanguageIcon className="h-6 w-6" aria-hidden="true" />
              </button>
              {langDropdownOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-28 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5">
                  <button onClick={() => { setLanguage('en'); setLangDropdownOpen(false); }} className={`w-full text-left px-4 py-2 text-sm ${language === 'en' ? 'font-bold text-primary' : 'text-dark-gray dark:text-dark-text'} hover:bg-gray-100 dark:hover:bg-gray-700`}>English</button>
                  <button onClick={() => { setLanguage('es'); setLangDropdownOpen(false); }} className={`w-full text-left px-4 py-2 text-sm ${language === 'es' ? 'font-bold text-primary' : 'text-dark-gray dark:text-dark-text'} hover:bg-gray-100 dark:hover:bg-gray-700`}>Español</button>
                </div>
              )}
            </div>
            
            {/* Notifications Dropdown */}
            <div className="relative">
                <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                type="button"
                className="p-1 rounded-full text-medium-gray dark:text-dark-text-secondary hover:text-dark-gray dark:hover:text-dark-text focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary relative"
                >
                    <span className="sr-only">{t('header.notifications')}</span>
                    <BellIcon className="h-6 w-6" aria-hidden="true" />
                    {unreadCount > 0 && (
                        <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-accent ring-2 ring-white dark:ring-dark-surface" />
                    )}
                </button>
                {notificationsOpen && (
                    <div className="origin-top-right absolute right-0 mt-2 w-80 rounded-md shadow-lg bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5">
                        <div className="p-2 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                            <h3 className="font-semibold text-dark-gray dark:text-dark-text">{t('header.notifications')}</h3>
                        </div>
                        <div className="py-1 max-h-96 overflow-y-auto">
                            {notifications.length > 0 ? notifications.map(notif => (
                                <div key={notif.id} onClick={() => !notif.read && markAsRead(notif.id)} className={`p-3 flex items-start space-x-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer ${!notif.read ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}>
                                    <div className="flex-shrink-0">{notif.icon}</div>
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-dark-gray dark:text-dark-text">{notif.title}</p>
                                        <p className="text-sm text-medium-gray dark:text-dark-text-secondary">{notif.description}</p>
                                        {notif.action && (
                                            <Button size="sm" onClick={notif.action.onClick} className="mt-2">{notif.action.label}</Button>
                                        )}
                                    </div>
                                    <p className="text-xs text-medium-gray dark:text-dark-text-secondary whitespace-nowrap">{notif.time}</p>
                                </div>
                            )) : (
                                <p className="text-center p-4 text-sm text-medium-gray dark:text-dark-text-secondary">{t('header.noNotifications')}</p>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* User Dropdown */}
            <div className="relative">
              <div>
                <button
                  type="button"
                  className="max-w-xs bg-white dark:bg-dark-surface rounded-full flex items-center text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                >
                  <span className="sr-only">{t('header.userMenu')}</span>
                  <UserCircleIcon className="h-8 w-8 text-medium-gray dark:text-dark-text-secondary" />
                </button>
              </div>

              {userDropdownOpen && (
                <div
                  className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white dark:bg-gray-800 ring-1 ring-black ring-opacity-5 focus:outline-none"
                  role="menu"
                  aria-orientation="vertical"
                >
                  <a href="#" className="block px-4 py-2 text-sm text-dark-gray dark:text-dark-text hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">
                    {t('header.profile')}
                  </a>
                  <a href="#" className="block px-4 py-2 text-sm text-dark-gray dark:text-dark-text hover:bg-gray-100 dark:hover:bg-gray-700" role="menuitem">
                    {t('header.settings')}
                  </a>
                  <button
                    onClick={logout}
                    className="w-full text-left flex items-center px-4 py-2 text-sm text-dark-gray dark:text-dark-text hover:bg-gray-100 dark:hover:bg-gray-700"
                    role="menuitem"
                  >
                    <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2" />
                    {t('header.signOut')}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
