import { useContext } from 'react';
import { SignupContext } from '../context/SignupContext.jsx';

export function useSignup() {
  const ctx = useContext(SignupContext);
  if (!ctx) {
    throw new Error('useSignup must be used within a SignupProvider');
  }
  return ctx;
}
