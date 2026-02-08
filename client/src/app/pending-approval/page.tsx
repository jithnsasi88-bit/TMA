"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/Card";
import { Clock, LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";

export default function PendingApprovalPage() {
    const { logout, user } = useAuth();

    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />
            <main className="flex-1 flex items-center justify-center p-4 py-10">
                <Card className="w-full max-w-md text-center p-8 border-t-4 border-t-kerala-gold shadow-lg animate-fade-in-up">
                    <div className="flex justify-center mb-6">
                        <div className="bg-kerala-gold/10 p-4 rounded-full">
                            <Clock className="h-16 w-16 text-kerala-gold" />
                        </div>
                    </div>

                    <h2 className="text-2xl font-serif font-bold text-kerala-dark mb-4">
                        Application Under Review
                    </h2>

                    <p className="text-kerala-dark/80 mb-4">
                        Thank you for completing your profile, <strong>{user?.name}</strong>.
                    </p>

                    <p className="text-kerala-dark/80 mb-8">
                        Your membership application has been submitted and is currently being reviewed by our administrators.
                        You will be notified once your account is approved.
                    </p>

                    <p className="text-sm text-gray-500 mb-8">
                        Please check back later or contact the admin if you have any questions.
                    </p>

                    <Button variant="outline" onClick={logout} className="w-full gap-2">
                        <LogOut className="h-4 w-4" /> Sign Out
                    </Button>
                </Card>
            </main>
            <Footer />
        </div>
    );
}
