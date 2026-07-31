
import React, { useState } from 'react';
import Button from '../ui/Button.jsx';

const CrashTest = () => {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error('Crash Test Error: Simulated front-end operational exception.');
  }

  return (
    <Button 
      variant="danger" 
      onClick={() => setShouldCrash(true)}
      className="!px-3 !py-1.5 text-xs bg-[#DC2626]"
    >
      Crash Test
    </Button>
  );
};

export default CrashTest;