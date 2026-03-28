import { forwardRef } from 'react';

const variants = {
  primary:
    'bg-gradient-to-r from-primary to-primary-container text-on-primary shadow-sm hover:opacity-[0.97] active:scale-[0.98]',
  outline:
    'border border-outline-variant text-primary bg-transparent hover:bg-surface-container-high active:scale-[0.98]',
  solid: 'bg-primary text-on-primary hover:opacity-90 active:scale-[0.98]',
  ghost: 'text-primary hover:bg-surface-container-high/80 active:scale-[0.98]',
};

const sizes = {
  md: 'px-8 py-3.5 text-sm tracking-wide',
  lg: 'px-10 py-5 text-sm tracking-wide',
  nav: 'px-5 py-2.5 text-sm tracking-wide',
};

export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', className = '', type = 'button', children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={`inline-flex items-center justify-center font-label font-medium transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`.trim()}
      {...rest}
    >
      {children}
    </button>
  );
});
