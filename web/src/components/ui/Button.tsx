import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...props
}) => {
    const baseStyles = "rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 inline-flex items-center justify-center backdrop-blur-sm";

    const variants = {
        primary: "bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-700 hover:via-purple-700 hover:to-pink-700 shadow-xl hover:shadow-2xl text-white border border-purple-500/20",
        secondary: "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-xl hover:shadow-2xl text-white border border-cyan-400/20",
        outline: "border-2 border-purple-500 text-purple-600 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white bg-white/50 backdrop-blur-sm",
    };

    const sizes = {
        sm: "px-6 py-3 text-sm",
        md: "px-8 py-4 text-base",
        lg: "px-10 py-5 text-lg",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            style={{
                color: variant === 'outline' ? undefined : '#ffffff',
            }}
            {...props}
        >
            {children}
        </button>
    );
};
