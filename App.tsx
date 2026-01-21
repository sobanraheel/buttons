
import React from 'react';
import { ButtonVariant } from './types';
import ButtonShowcase from './components/ButtonShowcase';

const App: React.FC = () => {
  const variants = Object.values(ButtonVariant);

  return (
    <div className="min-h-screen bg-slate-950 p-8 md:p-12">
      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-12 items-center justify-items-center">
          {variants.map((variant) => (
            <ButtonShowcase 
              key={variant} 
              variant={variant} 
              label={variant === ButtonVariant.FAB ? "" : variant.charAt(0).toUpperCase() + variant.slice(1).replace('-', ' ')}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
