import React, { useEffect, useState } from 'react';

interface TransitionLayerProps {
  active: boolean;
  onTransitionComplete?: () => void;
}

export const TransitionLayer: React.FC<TransitionLayerProps> = ({ active, onTransitionComplete }) => {
  const [stage, setStage] = useState<'IDLE' | 'IN' | 'OUT'>('IDLE');

  useEffect(() => {
    if (active) {
      setStage('IN');
      const t1 = setTimeout(() => {
        setStage('OUT');
        if (onTransitionComplete) onTransitionComplete();
      }, 800); // Wait for cover

      const t2 = setTimeout(() => {
        setStage('IDLE');
      }, 1600); // Reset

      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [active, onTransitionComplete]);

  const getTransform = () => {
    if (stage === 'IDLE') return 'translateX(100%)';
    if (stage === 'IN') return 'translateX(0%)'; // Cover screen
    if (stage === 'OUT') return 'translateX(-100%)'; // Move away
    return 'translateX(100%)';
  };

  return (
    <div 
      className="fixed inset-0 z-50 pointer-events-none flex"
      style={{ 
        transform: getTransform(), 
        transition: 'transform 0.8s cubic-bezier(0.65, 0, 0.35, 1)',
        width: '120vw', // Extra width for skew
        left: '-10vw'
      }}
    >
        <div className="h-full w-full bg-[#c82337] transform -skew-x-12 relative border-r-4 border-black"></div>
        <div className="h-full w-24 bg-[#e06236] transform -skew-x-12 relative -ml-12 border-r-4 border-black"></div>
        <div className="h-full w-24 bg-[#d7ab61] transform -skew-x-12 relative -ml-12 border-r-4 border-black"></div>
        <div className="h-full w-24 bg-[#2f4c79] transform -skew-x-12 relative -ml-12 border-r-4 border-black"></div>
    </div>
  );
};