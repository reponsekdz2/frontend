import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

const Accounting: React.FC = () => {
  const { t } = useLanguage();
  return (
    <div>
      <h1 className="text-3xl font-bold text-dark-gray dark:text-dark-text">{t('accounting.title')}</h1>
      <p className="mt-4 text-medium-gray dark:text-dark-text-secondary">{t('accounting.description')}</p>
    </div>
  );
};

export default Accounting;