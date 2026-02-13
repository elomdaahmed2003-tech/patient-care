import React from 'react';
import { Loader2 } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    disabled,
    ...props
}) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed transform-gpu active:scale-[0.98]';

    const variants = {
        primary: 'bg-[#1976D2] text-white shadow-[0_2px_8px_rgba(25,118,210,0.2)] hover:bg-[#1565C0] hover:shadow-[0_4px_12px_rgba(25,118,210,0.3)] hover:-translate-y-[1px] active:bg-[#0D47A1] active:translate-y-0 disabled:bg-[#E0E0E0] disabled:text-[#9E9E9E] disabled:shadow-none focus:ring-[#1976D2]',
        secondary: 'bg-[#F5F5F5] dark:bg-slate-800 border border-[#E0E0E0] dark:border-slate-700 text-[#424242] dark:text-slate-300 hover:bg-[#EEEEEE] dark:hover:bg-slate-700 active:bg-[#E0E0E0] disabled:opacity-50 focus:ring-slate-400',
        outline: 'border-2 border-[#1976D2] bg-transparent text-[#1976D2] hover:bg-[#1976D2]/5 active:bg-[#1976D2]/10 disabled:opacity-50 focus:ring-[#1976D2]',
        ghost: 'bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 active:bg-slate-200 focus:ring-slate-500',
        danger: 'bg-[#F44336] text-white hover:bg-[#D32F2F] active:bg-[#B71C1C] disabled:opacity-50 focus:ring-[#F44336]',
        success: 'bg-[#4CAF50] text-white hover:bg-[#43A047] active:bg-[#2E7D32] disabled:opacity-50 focus:ring-[#4CAF50]',
    };

    const sizes = {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 py-2.5',
        lg: 'h-[56px] px-8 text-base font-black',
    };

    return (
        <button
            className={cn(
                baseStyles,
                variants[variant],
                sizes[size],
                isLoading && 'opacity-70',
                className
            )}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading && <Loader2 className="ml-2 h-5 w-5 animate-spin" />}
            {!isLoading && leftIcon && <span className="ml-2">{leftIcon}</span>}
            {children}
            {!isLoading && rightIcon && <span className="mr-2">{rightIcon}</span>}
        </button>
    );
};
