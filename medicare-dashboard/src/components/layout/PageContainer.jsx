
import React from 'react';

const PageContainer = ({ children }) => {
  return (
    <main className="max-w-[1200px] mx-auto px-6 py-6 space-y-6">
      {children}
    </main>
  );
};

export default PageContainer;