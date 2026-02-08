"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/Card";
import api from "@/utils/api";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

function VerifyEmailContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const token = searchParams.get("token");
    const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
    const [message, setMessage] = useState("Verifying your email...");
    const { login } = useAuth();

    useEffect(() => {
        if (!token) {
            setStatus('error');
            setMessage("Invalid verification link.");
            return;
        }

        const verify = async () => {
            try {
                const response = await api.post('/auth/verify-email', { token });
                setStatus('success');
                setMessage(response.data.message);

                // Optional: Auto-login logic if backend returned token, but usually we ask to login
                // or redirect to login. For now, we will guide to login then complete profile.
            } catch (error: any) {
                setStatus('error');
                setMessage(error.response?.data?.message || "Verification failed.");
            }
        };

        verify();
    }, [token]);

    return (
        <Card className="w-full max-w-md text-center p-8 border-t-4 border-t-kerala-gold shadow-lg">
            <div className="flex justify-center mb-6">
                {status === 'loading' && <Loader2 className="h-16 w-16 text-kerala-gold animate-spin" />}
                {status === 'success' && <CheckCircle className="h-16 w-16 text-kerala-green" />}
                {status === 'error' && <XCircle className="h-16 w-16 text-red-500" />}
            </div>

            <h2 className="text-2xl font-serif font-bold text-kerala-dark mb-4">
                {status === 'loading' && "Verifying..."}
                {status === 'success' && "Email Verified!"}
                {status === 'error' && "Verification Failed"}
            </h2>

            <p className="text-kerala-dark/80 mb-8">
                {message}
            </p>

            {status === 'success' && (
                <div className="space-y-4">
                    <p className="text-sm text-kerala-dark/60">
                        Please login to complete your profile registration.
                    </p>
                    <Link href="/login?redirect=/complete-profile">
                        <Button className="w-full">Proceed to Login</Button>
                    </Link>
                </div>
            )}

            {status === 'error' && (
                <Link href="/register">
                    <Button variant="outline" className="w-full">Back to Registration</Button>
                </Link>
            )}
        </Card>
    );
}

export default function VerifyEmailPage() {
    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />
            <main className="flex-1 flex items-center justify-center p-4 py-10">
                <Suspense fallback={<div className="text-center">Loading...</div>}>
                    <VerifyEmailContent />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}
