import React from 'react';
import PageTitle from './PageTitle';

import MobileSidebar from './mobile-sidebar';

interface HeaderProps {
  title: string;
  subtitle: string;
  actions?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, actions }) => {
  return (
    <header className="mb-8 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <MobileSidebar />
        <PageTitle title={title} subtitle={subtitle} />
      </div>
      {actions && <div className="flex-shrink-0">{actions}</div>}
    </header>
  );
};

export default Header;





