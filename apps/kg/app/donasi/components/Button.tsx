import { ReactNode } from 'react';

export const Button = ({
  children,
  className = '',
  ...props
}: {
  children: ReactNode;
  className: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}) => {
  return (
    <button
      className={`inline-flex items-center justify-center px-4 py-2 font-medium rounded-lg
        transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 
        disabled:opacity-50 disabled:pointer-events-none transform ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
