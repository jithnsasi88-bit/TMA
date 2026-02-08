"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setLoading(false);
        setSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-kerala-green text-white py-16 px-4">
                <div className="container mx-auto text-center animate-fade-in-up">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Get in Touch</h1>
                    <p className="text-lg max-w-2xl mx-auto opacity-90">
                        Have questions about membership, events, or our community? We'd love to hear from you.
                    </p>
                </div>
            </section>

            <main className="flex-1 container mx-auto px-4 py-12">
                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">

                    {/* Contact Information */}
                    <div className="space-y-8 animate-fade-in-up delay-100">
                        <div>
                            <h2 className="text-2xl font-serif font-bold text-kerala-green mb-6">Contact Information</h2>
                            <div className="space-y-6">
                                <Card className="border-l-4 border-l-kerala-gold">
                                    <CardContent className="flex items-start gap-4 p-6">
                                        <MapPin className="h-6 w-6 text-kerala-green shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-kerala-dark mb-1">Our Location</h3>
                                            <p className="text-kerala-dark/80">
                                                Timaru, South Canterbury<br />
                                                New Zealand
                                            </p>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-l-4 border-l-kerala-gold">
                                    <CardContent className="flex items-start gap-4 p-6">
                                        <Mail className="h-6 w-6 text-kerala-green shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-kerala-dark mb-1">Email Us</h3>
                                            <p className="text-kerala-dark/80">contact@tma.org.nz</p>
                                        </div>
                                    </CardContent>
                                </Card>

                                <Card className="border-l-4 border-l-kerala-gold">
                                    <CardContent className="flex items-start gap-4 p-6">
                                        <Phone className="h-6 w-6 text-kerala-green shrink-0 mt-1" />
                                        <div>
                                            <h3 className="font-bold text-kerala-dark mb-1">Phone</h3>
                                            <p className="text-kerala-dark/80">+64 123 456 789</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="animate-fade-in-up delay-200">
                        <Card className="shadow-lg border-t-4 border-t-kerala-green">
                            <CardHeader>
                                <CardTitle className="text-xl">Send us a Message</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {submitted ? (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Send className="h-8 w-8 text-green-600" />
                                        </div>
                                        <h3 className="text-xl font-bold text-kerala-dark mb-2">Message Sent!</h3>
                                        <p className="text-kerala-dark/70 mb-6">
                                            Thank you for contacting us. We will get back to you shortly.
                                        </p>
                                        <Button onClick={() => setSubmitted(false)} variant="outline">
                                            Send Another Message
                                        </Button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-4">
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            <Input label="First Name" required placeholder="John" />
                                            <Input label="Last Name" required placeholder="Doe" />
                                        </div>
                                        <Input label="Email" type="email" required placeholder="john@example.com" />
                                        <div className="space-y-1">
                                            <label className="text-sm font-medium text-kerala-dark">Message</label>
                                            <textarea
                                                className="flex min-h-[120px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                                required
                                                placeholder="How can we help you?"
                                            ></textarea>
                                        </div>
                                        <Button type="submit" className="w-full" disabled={loading}>
                                            {loading ? "Sending..." : "Send Message"}
                                        </Button>
                                    </form>
                                )}
                            </CardContent>
                        </Card>
                    </div>

                </div>
            </main>
            <Footer />
        </div>
    );
}
