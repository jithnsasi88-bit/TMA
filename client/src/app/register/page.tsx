"use client";

import { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import api from "@/utils/api";
import { useAuth } from "@/context/AuthContext";
import { CheckCircle } from "lucide-react";

export default function RegisterPage() {
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match!");
            return;
        }

        setLoading(true);
        setError("");

        try {
            await api.post('/auth/register', {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            setSuccess(true);
        } catch (err: any) {
            setError(err.response?.data?.message || err.response?.data?.errors?.[0]?.message || "Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-screen bg-kerala-cream flex flex-col">
                <Navbar />
                <main className="flex-1 flex items-center justify-center p-4 py-10">
                    <div className="w-full max-w-md animate-fade-in-up">
                        <Card className="border-t-4 border-t-kerala-gold shadow-lg text-center p-8">
                            <div className="flex justify-center mb-6">
                                <CheckCircle className="h-16 w-16 text-kerala-green" />
                            </div>
                            <h2 className="text-2xl font-serif font-bold text-kerala-dark mb-4">Check Your Email</h2>
                            <p className="text-kerala-dark/80 mb-6">
                                We've sent a verification link to <strong>{formData.email}</strong>.
                                Please click the link to verify your account and complete your profile.
                            </p>
                            <p className="text-sm text-kerala-dark/60">
                                Didn't receive the email? Check your spam folder or try registering again.
                            </p>
                        </Card>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />
            <main className="flex-1 flex items-center justify-center p-4 py-10">
                <div className="w-full max-w-md animate-fade-in-up">
                    <Card className="border-t-4 border-t-kerala-green shadow-lg">
                        <CardHeader className="text-center pb-2">
                            <CardTitle className="text-2xl text-kerala-green">Join the Community</CardTitle>
                            <p className="text-sm text-kerala-dark/70 mt-2">
                                Create your account to start the registration process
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
                                    label="Full Name"
                                    name="name"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                                <Input
                                    label="Email Address"
                                    type="email"
                                    name="email"
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                                <Input
                                    label="Password"
                                    type="password"
                                    name="password"
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    minLength={6}
                                />
                                <Input
                                    label="Confirm Password"
                                    type="password"
                                    name="confirmPassword"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />

                                <div className="pt-2">
                                    <Button type="submit" className="w-full" disabled={loading}>
                                        {loading ? "Creating Account..." : "Next Step: Verification"}
                                    </Button>
                                </div>
                            </form>

                            <div className="mt-6 text-center text-sm text-kerala-dark/70">
                                Already a member?{" "}
                                <Link href="/login" className="text-kerala-green font-medium hover:underline">
                                    Sign In
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
            <Footer />
        </div>
    );
}
