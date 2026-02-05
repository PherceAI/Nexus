
import React from 'react';

interface PageTitleProps {
  title: string;
  subtitle: string;
}

const PageTitle: React.FC<PageTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="animate-fade-in">
      <h1 className="text-4xl font-black text-slate-900 tracking-tight">{title}</h1>
      <p className="text-base text-slate-500 mt-2 font-medium">{subtitle}</p>
    </div>
  );
};

export default PageTitle;





