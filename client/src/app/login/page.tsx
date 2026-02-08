"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import api from "@/utils/api";
import { useAuth } from "@/context/AuthContext";
import { useSearchParams } from "next/navigation";

function LoginContent() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const [error, setError] = useState("");
    const searchParams = useSearchParams();
    const redirect = searchParams.get("redirect") || "/dashboard";

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const response = await api.post('/auth/login', { email, password });
            login(response.data.token, response.data.user, redirect);
        } catch (err: any) {
            setError(err.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md animate-fade-in-up">
            <Card className="border-t-4 border-t-kerala-gold shadow-lg">
                <CardHeader className="text-center pb-2">
                    <CardTitle className="text-2xl text-kerala-green">Welcome Back</CardTitle>
                    <p className="text-sm text-kerala-dark/70 mt-2">
                        Sign in to access your TMA account
                    </p>
                </CardHeader>
                <CardContent>
                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-md text-sm mb-4">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <label className="text-sm font-medium text-kerala-dark">Password</label>
                                <Link href="/forgot-password" className="text-xs text-kerala-green hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <Input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm text-kerala-dark/70">
                        Don't have an account?{" "}
                        <Link href="/register" className="text-kerala-green font-medium hover:underline">
                            Join TMA
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />
            <main className="flex-1 flex items-center justify-center p-4">
                <Suspense fallback={<div>Loading...</div>}>
                    <LoginContent />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
}
