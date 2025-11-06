
import React from 'react';

interface PageContainerProps {
  title: string;
  children: React.ReactNode;
  headerActions?: React.ReactNode;
}

const PageContainer: React.FC<PageContainerProps> = ({ title, children, headerActions }) => {
  return (
    <div className="container mx-auto px-0 md:px-4 py-0">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
        {headerActions && <div>{headerActions}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
};

export default PageContainer;
