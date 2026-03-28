export function Container({ as: Component = 'div', children, className = '', ...rest }) {
  return (
    <Component
      className={`mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-20 ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
