import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { BuildingLibraryIcon } from '@heroicons/react/24/solid';
import { useLanguage } from '../../hooks/useLanguage';

const Login: React.FC = () => {
  const { login } = useAuth();
  const { t } = useLanguage();
  const [tenant, setTenant] = useState('default');
  const [username, setUsername] = useState('mifos');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tenant || !username || !password) {
      setError(t('login.error'));
      return;
    }
    setError('');
    // In a real app, API call would happen here.
    // For this demo, we just call the login function from the context.
    login(tenant, username);
  };

  return (
    <div className="min-h-screen bg-light-gray dark:bg-dark-bg flex flex-col justify-center items-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center items-center">
          <BuildingLibraryIcon className="h-12 w-auto text-primary" />
          <h2 className="ml-3 text-center text-3xl font-extrabold text-dark-gray dark:text-dark-text">
            {t('login.title')}
          </h2>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white dark:bg-dark-surface py-8 px-4 shadow-lg sm:rounded-lg sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="tenant" className="block text-sm font-medium text-medium-gray dark:text-dark-text-secondary">
                {t('login.tenantId')}
              </label>
              <div className="mt-1">
                <input
                  id="tenant"
                  name="tenant"
                  type="text"
                  required
                  value={tenant}
                  onChange={(e) => setTenant(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white dark:bg-gray-700 dark:text-dark-text"
                />
              </div>
            </div>

            <div>
              <label htmlFor="username" className="block text-sm font-medium text-medium-gray dark:text-dark-text-secondary">
                {t('login.username')}
              </label>
              <div className="mt-1">
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white dark:bg-gray-700 dark:text-dark-text"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-medium-gray dark:text-dark-text-secondary">
                {t('login.password')}
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white dark:bg-gray-700 dark:text-dark-text"
                />
              </div>
            </div>
            
            {error && <p className="text-sm text-accent">{error}</p>}

            <div className="flex items-center justify-between">
              <div className="text-sm">
                <a href="#" className="font-medium text-primary hover:text-blue-700">
                  {t('login.forgotPassword')}
                </a>
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors duration-300"
              >
                {t('login.signIn')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;