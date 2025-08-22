// components/ui/button.tsx
import * as React from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 
    | 'default' 
    | 'destructive' 
    | 'outline' 
    | 'secondary' 
    | 'ghost' 
    | 'link'
    | 'gradient'
    | 'ghost-gradient'
    | 'subtle';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  isLoading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className, 
    variant = 'default', 
    size = 'default', 
    isLoading = false, 
    iconLeft, 
    iconRight, 
    children, 
    ...props 
  }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
          {
            // Variants
            'bg-primary text-primary-foreground hover:bg-primary/90': variant === 'default',
            'bg-destructive text-destructive-foreground hover:bg-destructive/90': variant === 'destructive',
            'border border-input bg-background hover:bg-accent hover:text-accent-foreground': variant === 'outline',
            'bg-secondary text-secondary-foreground hover:bg-secondary/80': variant === 'secondary',
            'hover:bg-accent hover:text-accent-foreground': variant === 'ghost',
            'text-primary underline-offset-4 hover:underline': variant === 'link',

            // New variants
            'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md hover:shadow-lg hover:from-violet-700 hover:to-purple-700':
              variant === 'gradient',
            'bg-transparent text-violet-600 hover:text-violet-700 hover:bg-violet-50 border border-transparent':
              variant === 'ghost-gradient',
            'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200':
              variant === 'subtle',
          },
          {
            // Sizes
            'h-10 px-4 py-2 text-sm': size === 'default',
            'h-9 px-3 text-sm rounded-md': size === 'sm',
            'h-11 px-6 text-base rounded-lg': size === 'lg',
            'h-10 w-10 p-0 flex items-center justify-center': size === 'icon',
          },
          className
        )}
        aria-busy={isLoading}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {/* Left Icon */}
        {iconLeft && !isLoading && <span className="mr-2">{iconLeft}</span>}

        {/* Loading Spinner */}
        {isLoading && (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        )}

        {children}

        {/* Right Icon */}
        {iconRight && !isLoading && <span className="ml-2">{iconRight}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };
