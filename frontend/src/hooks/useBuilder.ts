// === CUSTOM HOOK: useBuilder (TYPESCRIPT) ===
import { useContext } from 'react';
import { BuilderContext } from '../context/BuilderContext';
import { BuilderContextType } from '../types';

export const useBuilder = (): BuilderContextType => {
  const context = useContext(BuilderContext);
  if (!context) {
    throw new Error('useBuilder phải được sử dụng bên trong BuilderProvider');
  }
  return context;
};

export default useBuilder;
