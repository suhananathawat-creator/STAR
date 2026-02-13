import React from 'react';
import { TypeFan } from './components/TypeFan';
import { BackgroundGrid } from './components/BackgroundGrid';

const App: React.FC = () => {
  return (
    <div className="relative w-full h-screen bg-black text-white overflow-hidden flex flex-col items-center justify-center">
      
      {/* Subtle background texture/grid */}
      <BackgroundGrid />

      {/* Main Interactive Component */}
      <div className="z-10 relative w-full h-full flex items-center justify-center">
        <TypeFan />
      </div>
    </div>
  );
};

export default App;