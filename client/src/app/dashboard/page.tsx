"use client";

import { useAuth } from "@/context/AuthContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/login");
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-kerala-cream">
                <div className="animate-pulse text-kerala-green font-medium">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-kerala-cream">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
                <div className="bg-white rounded-lg shadow border border-kerala-gold/20 p-6 md:p-8">
                    <h1 className="text-3xl font-serif font-bold text-kerala-green mb-2">
                        Welcome, {user.name}
                    </h1>
                    <p className="text-gray-600 mb-8">Manage your profile and activities</p>

                    {user.role === 'ADMIN' && (
                        <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-blue-800">Admin Access Available</h3>
                                <p className="text-sm text-blue-600">You have administrator privileges.</p>
                            </div>
                            <Link href="/admin">
                                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                                    Go to Admin Panel
                                </Button>
                            </Link>
                        </div>
                    )}

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="p-6 bg-kerala-cream/30 rounded-lg border border-kerala-green/10">
                            <h3 className="font-semibold text-lg text-kerala-dark mb-2">My Membership</h3>
                            <p className="text-sm text-gray-600 mb-4">Check status and renew membership</p>
                            <Link href="/membership">
                                <Button variant="secondary" size="sm" className="w-full">View Status</Button>
                            </Link>
                        </div>

                        <div className="p-6 bg-kerala-cream/30 rounded-lg border border-kerala-green/10">
                            <h3 className="font-semibold text-lg text-kerala-dark mb-2">My Events</h3>
                            <p className="text-sm text-gray-600 mb-4">Upcoming registered events</p>
                            <Link href="/events/my-events">
                                <Button variant="outline" size="sm" className="w-full">View Events</Button>
                            </Link>
                        </div>

                        <div className="p-6 bg-kerala-cream/30 rounded-lg border border-kerala-green/10">
                            <h3 className="font-semibold text-lg text-kerala-dark mb-2">Creative Posts</h3>
                            <p className="text-sm text-gray-600 mb-4">Share your ideas and stories</p>
                            <Link href="/creative">
                                <Button variant="primary" size="sm" className="w-full">New Application</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
