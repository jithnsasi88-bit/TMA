import { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kerala-gold disabled:pointer-events-none disabled:opacity-50',
                    {
                        'bg-kerala-green text-white hover:bg-green-800 shadow-md': variant === 'primary',
                        'bg-kerala-gold text-kerala-dark hover:bg-yellow-600': variant === 'secondary',
                        'border-2 border-kerala-green text-kerala-green hover:bg-kerala-green/10': variant === 'outline',
                        'hover:bg-kerala-green/10 text-kerala-green': variant === 'ghost',
                        'h-9 px-4 py-2 text-sm': size === 'sm',
                        'h-10 px-6 py-2': size === 'md',
                        'h-12 px-8 text-lg hover:-translate-y-0.5 transition-transform': size === 'lg', // Adding slight lift on large buttons
                    },
                    className
                )}
                {...props}
            />
        );
    }
);
Button.displayName = 'Button';

export { Button, cn };
