import React from 'react';
import { useRouter } from '../context/RouterContext';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'lg';
  to?: string;
  children: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  to,
  children,
  className = '',
  onClick,
  type = 'button',
  ...rest
}: ButtonProps) {
  const { navigate } = useRouter();

  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#00A8FF] focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const sizeStyles =
    size === 'lg' ? 'px-6 py-3.5 text-sm sm:text-base min-h-[46px]' : 'px-4 py-2.5 text-sm min-h-[40px]';

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-[#087BFF] to-[#00A8FF] text-white shadow-[0_0_24px_rgba(8,123,255,0.28)] hover:brightness-110 hover:-translate-y-0.5 active:translate-y-0',
    secondary:
      'bg-[#071426] text-white border border-white/15 hover:border-[#00A8FF]/60 hover:bg-[#0B1E38] hover:-translate-y-0.5 active:translate-y-0',
    ghost:
      'bg-transparent text-[#AAB4C3] hover:text-white hover:bg-white/5',
  }[variant];

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) onClick(e);
    if (to && !e.defaultPrevented) {
      navigate(to);
    }
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      className={`${baseStyles} ${sizeStyles} ${variantStyles} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
