import { createContext, useCallback, useMemo, useReducer, useRef } from 'react';
import { loadProgress, saveProgress, clearProgress } from '../utils/storage.js';

const persisted = loadProgress();

const initialState = {
  currentStep: 1,
  termsAccepted: false,

  email: '',
  otpInput: '',
  generatedOtp: '',
  otpCreatedAt: null,
  otpExpiry: null,
  isEmailVerified: false,

  firstName: '',
  lastName: '',
  age: '',
  pronouns: '',

  state: '',
  city: '',
  college: '',
  additionalDetails: '',

  loading: false,
  errors: {},
  submitted: false,
  completed: false,

  toasts: [],

  ...(persisted || {}),
  // Never trust persisted OTP/auth material or loading/error transient state
  otpInput: '',
  generatedOtp: '',
  otpCreatedAt: null,
  otpExpiry: null,
  loading: false,
  errors: {},
  toasts: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'UPDATE_FIELDS':
      return { ...state, ...action.payload };
    case 'SET_ERRORS':
      return { ...state, errors: { ...state.errors, ...action.payload } };
    case 'CLEAR_ERROR': {
      const nextErrors = { ...state.errors };
      delete nextErrors[action.payload];
      return { ...state, errors: nextErrors };
    }
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'GO_TO_STEP':
      return { ...state, currentStep: action.payload, errors: {} };
    case 'RESET_OTP_STATE':
      return {
        ...state,
        otpInput: '',
        generatedOtp: '',
        otpCreatedAt: null,
        otpExpiry: null,
        isEmailVerified: false,
      };
    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] };
    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.payload) };
    case 'RESET_ALL':
      clearProgress();
      return { ...initialState, toasts: state.toasts };
    default:
      return state;
  }
}

export const SignupContext = createContext(null);

export function SignupProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const toastId = useRef(0);

  const updateFields = useCallback((payload) => {
    dispatch({ type: 'UPDATE_FIELDS', payload });
    saveProgress({ ...state, ...payload });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  const setErrors = useCallback((payload) => dispatch({ type: 'SET_ERRORS', payload }), []);
  const clearError = useCallback((field) => dispatch({ type: 'CLEAR_ERROR', payload: field }), []);
  const setLoading = useCallback((value) => dispatch({ type: 'SET_LOADING', payload: value }), []);
  const goToStep = useCallback((step) => {
    dispatch({ type: 'GO_TO_STEP', payload: step });
    saveProgress({ ...state, currentStep: step });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);
  const resetOtpState = useCallback(() => dispatch({ type: 'RESET_OTP_STATE' }), []);
  const resetAll = useCallback(() => dispatch({ type: 'RESET_ALL' }), []);

  const addToast = useCallback((message, type = 'info') => {
    const id = ++toastId.current;
    dispatch({ type: 'ADD_TOAST', payload: { id, message, type } });
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', payload: id }), 4500);
  }, []);

  const removeToast = useCallback((id) => dispatch({ type: 'REMOVE_TOAST', payload: id }), []);

  const value = useMemo(
    () => ({
      ...state,
      updateFields,
      setErrors,
      clearError,
      setLoading,
      goToStep,
      resetOtpState,
      resetAll,
      addToast,
      removeToast,
    }),
    [state, updateFields, setErrors, clearError, setLoading, goToStep, resetOtpState, resetAll, addToast, removeToast]
  );

  return <SignupContext.Provider value={value}>{children}</SignupContext.Provider>;
}
