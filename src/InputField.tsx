import { useState, useRef, useEffect } from 'react';

interface InputFieldProps {
  value?: string;
  onChange?:  (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  loading ?: boolean;
  invalid?: boolean;
  variant?: 'outlined' | 'filled' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: string;
}
const InputField = ({
  value = '',
  onChange,
  label = '',
  placeholder = '',
  helperText = '',
  errorMessage = '',
  loading = false,
  disabled = false,
  invalid = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  ...props
} : InputFieldProps )=> {
  const [inputValue, setInputValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (onChange) {
      onChange(e);
    }
  };


  const handleClear = () => {
  const fakeEvent = {
    target: { value: '' },
    currentTarget: { value: '' },
    bubbles: false,
    cancelable: false,
    defaultPrevented: false,
    eventPhase: 0,
    isTrusted: true,
    nativeEvent: {} as any,
    preventDefault: () => {},
    stopPropagation: () => {},
  } as React.ChangeEvent<HTMLInputElement>;

  onChange?.(fakeEvent);
  inputRef.current?.focus();
};

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm': return 'px-3 py-1.5 text-sm';
      case 'lg': return 'px-4 py-3 text-lg';
      default: return 'px-3.5 py-2 text-base';
    }
  };

  const getVariantClasses = () => {
    const baseClasses = 'w-full rounded-lg transition-all duration-200';
    const focusClasses = isFocused ? 'ring-2 ring-offset-1' : '';
    
    switch (variant) {
      case 'filled':
        return `${baseClasses} bg-gray-100 border border-gray-200 ${focusClasses} ${
          isFocused ? 'ring-blue-500 border-blue-500' : ''
        } ${invalid ? 'border-red-500 bg-red-50' : ''}`;
      case 'ghost':
        return `${baseClasses} border-none bg-transparent border-b-2 border-gray-300 ${focusClasses} ${
          isFocused ? 'ring-0 ring-transparent border-blue-500' : ''
        } ${invalid ? 'border-red-500' : ''}`;
      default: // outlined
        return `${baseClasses} border-2 ${focusClasses} ${
          isFocused ? 'ring-blue-500 border-blue-500' : 'border-gray-300'
        } ${invalid ? 'border-red-500' : ''}`;
    }
  };

  const getInputType = () => {
    if (type === 'password') {
      return showPassword ? 'text' : 'password';
    }
    return type;
  };

  const hasValue = inputValue.length > 0;
  const showError = invalid && errorMessage;
  const showHelper = !showError && helperText;

  return (
    <div className="w-full">
      <div className="relative">
        <input
          ref={inputRef}
          type={getInputType()}
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            ${getVariantClasses()}
            ${getSizeClasses()}
            ${disabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'text-gray-900'}
            placeholder-gray-400
            focus:outline-none
          `}
          aria-invalid={invalid}
          aria-describedby={showError ? 'error-message' : showHelper ? 'helper-text' : undefined}
          {...props}
        />
        
        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
          {hasValue && type !== 'password' && !disabled && (
            <button
              type="button"
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600 focus:outline-none"
              aria-label="Clear input"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </button>
          )}
          
          {type === 'password' && !disabled && (
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="text-gray-400 hover:text-gray-600 focus:outline-none"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                  <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
      
      {showError && (
        <p id="error-message" className="mt-1 text-sm text-red-600 flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {errorMessage}
        </p>
      )}
      
      {showHelper && (
        <p id="helper-text" className="mt-1 text-sm text-gray-500">
          {helperText}
        </p>
      )}
    </div>
  );
};
export default InputField;