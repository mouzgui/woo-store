export const Button = ({
  variant = "primary",
  size = "default",
  children,
  className = "",
  ...props
}) => {
  const variants = {
    primary:
      "bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:shadow-xl hover:shadow-violet-500/25",
    outline:
      "border-2 border-violet-600 dark:border-violet-400 text-violet-600 dark:text-violet-400 hover:bg-violet-600 hover:text-white dark:hover:bg-violet-400 dark:hover:text-gray-900",
    ghost: "hover:text-violet-600 dark:hover:text-violet-400",
  };

  const sizes = {
    small: "px-4 py-2 text-sm rounded-lg",
    default: "px-6 py-3 rounded-xl",
    large: "px-8 py-4 text-lg rounded-xl",
  };

  return (
    <button
      className={`font-semibold transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 active:scale-95 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
