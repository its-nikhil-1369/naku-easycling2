import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className, hover = true }) => {
    return (
        <div
            className={cn(
                "glass rounded-2xl shadow-xl overflow-hidden",
                hover && "transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 hover:glow",
                className
            )}
        >
            {children}
        </div>
    );
};

interface CardHeaderProps {
    children: React.ReactNode;
    className?: string;
}

export const CardHeader: React.FC<CardHeaderProps> = ({ children, className }) => {
    return (
        <div className={cn("p-6", className)}>
            {children}
        </div>
    );
};

interface CardBodyProps {
    children: React.ReactNode;
    className?: string;
}

export const CardBody: React.FC<CardBodyProps> = ({ children, className }) => {
    return (
        <div className={cn("p-6 pt-0", className)}>
            {children}
        </div>
    );
};
