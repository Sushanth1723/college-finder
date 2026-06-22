import React, { createContext, useState } from 'react';

interface CompareContextType {
  selectedColleges: any[];
  toggleComparison: (college: any) => void;
  clearComparison: () => void;
}

export const CompareContext = createContext<CompareContextType | null>(null);

export const CompareProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedColleges, setSelectedColleges] = useState<any[]>([]);

  const toggleComparison = (college: any) => {
    setSelectedColleges(prev => {
      const exists = prev.some(c => c._id === college._id);
      if (exists) return prev.filter(c => c._id !== college._id);
      if (prev.length >= 3) return prev; // Upper structural matrix bound limit
      return [...prev, college];
    });
  };

  const clearComparison = () => setSelectedColleges([]);

  return (
    <CompareContext.Provider value={{ selectedColleges, toggleComparison, clearComparison }}>
      {children}
    </CompareContext.Provider>
  );
};
