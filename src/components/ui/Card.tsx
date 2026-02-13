import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
    description?: string;
    footer?: React.ReactNode;
    headerAction?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
    className,
    title,
    description,
    children,
    footer,
    headerAction,
    ...props
}) => {
    return (
        <div
            className={cn('bg-white dark:bg-[#1e293b] rounded-card border border-gray-100 dark:border-gray-800 shadow-soft hover:shadow-premium transition-all duration-300', className)}
            {...props}
        >
            {(title || description || headerAction) && (
                <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex justify-between items-start gap-4">
                    <div>
                        {title && <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">{title}</h3>}
                        {description && <p className="mt-2 text-[15px] text-slate-500 dark:text-gray-400 leading-relaxed">{description}</p>}
                    </div>
                    {headerAction && <div className="flex-shrink-0">{headerAction}</div>}
                </div>
            )}
            <div className="px-8 py-6">{children}</div>
            {footer && <div className="bg-slate-50 dark:bg-gray-800/50 px-8 py-5 border-t border-gray-100 dark:border-gray-800">{footer}</div>}
        </div>
    );
};
