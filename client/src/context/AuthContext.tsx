"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import api from '../utils/api';
import { useRouter } from 'next/navigation';

interface User {
    id: number;
    name: string;
    email: string;
    role: 'USER' | 'ADMIN';
    membership?: {
        status: 'ACTIVE' | 'PENDING' | 'EXPIRED' | 'REJECTED';
    };
    profile?: {
        phoneNumber?: string | null;
    } | null;
}

interface AuthContextType {
    user: User | null;
    login: (token: string, userData: User, redirectUrl?: string) => void;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (token && storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = (token: string, userData: User, redirectUrl: string = '/dashboard') => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);

        if (userData.role === 'ADMIN') {
            router.push(redirectUrl);
            return;
        }

        // Check for pending membership
        if (userData.membership?.status === 'PENDING') {
            // Check if profile is essentially complete (using phoneNumber as a proxy)
            const isProfileComplete = !!userData.profile?.phoneNumber;

            if (isProfileComplete) {
                router.push('/pending-approval');
            } else {
                // Allow access to complete-profile, or redirect there if trying to go elsewhere
                if (redirectUrl.includes('complete-profile')) {
                    router.push(redirectUrl);
                } else {
                    router.push('/complete-profile');
                }
            }
        } else {
            router.push(redirectUrl);
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (undefined === context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
