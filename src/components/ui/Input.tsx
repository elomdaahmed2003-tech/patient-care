import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { CheckCircle2, AlertCircle } from 'lucide-react';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    success?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, success, leftIcon, rightIcon, helperText, ...props }, ref) => {
        return (
            <div className="w-full group">
                {label && (
                    <label
                        htmlFor={props.id}
                        className="mb-2 block text-sm font-medium text-[#424242] dark:text-slate-300 transition-colors group-focus-within:text-primary-600"
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                            {leftIcon}
                        </div>
                    )}
                    <input
                        className={cn(
                            'block w-full h-[56px] rounded-lg border border-[#E0E0E0] dark:border-slate-700 bg-white dark:bg-slate-900 px-4 text-slate-900 dark:text-white text-base placeholder-[#666666] transition-all duration-200 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500',
                            'focus:border-primary-500 focus:border-2 focus:ring-[3px] focus:ring-primary-500/10',
                            leftIcon && 'pl-12',
                            rightIcon && 'pr-12',
                            error && 'border-[#F44336] border-2 focus:border-[#F44336] focus:ring-[#F44336]/10 animate-shake',
                            success && 'border-[#4CAF50] border-2 focus:border-[#4CAF50] focus:ring-[#4CAF50]/10',
                            className
                        )}
                        ref={ref}
                        aria-invalid={error ? 'true' : 'false'}
                        aria-describedby={cn(
                            error && `${props.id}-error`,
                            helperText && `${props.id}-helper`
                        )}
                        {...props}
                    />
                    {rightIcon && !error && !success && (
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-slate-400 group-focus-within:text-primary-500 transition-colors">
                            {rightIcon}
                        </div>
                    )}
                    {error && (
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-[#F44336]">
                            <AlertCircle className="w-5 h-5" />
                        </div>
                    )}
                    {success && (
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4 text-[#4CAF50]">
                            <CheckCircle2 className="w-5 h-5" />
                        </div>
                    )}
                </div>
                {error && (
                    <p id={`${props.id}-error`} className="mt-2 text-sm font-medium text-[#F44336]">
                        {error}
                    </p>
                )}
                {helperText && !error && (
                    <p id={`${props.id}-helper`} className="mt-2 text-sm text-[#757575] font-medium">
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);
Input.displayName = 'Input';
