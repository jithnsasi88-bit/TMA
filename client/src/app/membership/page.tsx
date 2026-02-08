"use client";

import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/Card";
import { Check, Users, User, Star } from "lucide-react";

export default function MembershipPage() {
    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-kerala-green text-white py-20 px-4">
                <div className="container mx-auto text-center animate-fade-in-up">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Join the TMA Family</h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 mb-8">
                        Become a member of the Timaru Malayalee Association and connect with your roots, culture, and community.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link href="#plans">
                            <Button variant="secondary" size="lg" className="font-bold">
                                View Plans
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            <main className="flex-1 container mx-auto px-4 py-16">

                {/* Benefits Section */}
                <div className="mb-20 animate-fade-in-up delay-100">
                    <h2 className="text-3xl font-serif font-bold text-center text-kerala-green mb-12">Membership Benefits</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <BenefitCard
                            icon={<Users className="h-10 w-10 text-kerala-gold" />}
                            title="Community Connection"
                            description="Connect with fellow Malayalees in Timaru through exclusive gatherings and networking events."
                        />
                        <BenefitCard
                            icon={<Star className="h-10 w-10 text-kerala-gold" />}
                            title="Event Discounts"
                            description="Enjoy special discounted rates for all major TMA events including Onam, Christmas, and Vishu celebrations."
                        />
                        <BenefitCard
                            icon={<User className="h-10 w-10 text-kerala-gold" />}
                            title="Voting Rights"
                            description="Have a say in the community's future. Eligible members can vote in AGM and committee elections."
                        />
                    </div>
                </div>

                {/* Pricing Plans */}
                <div id="plans" className="scroll-mt-24 animate-fade-in-up delay-200">
                    <h2 className="text-3xl font-serif font-bold text-center text-kerala-green mb-4">Choose Your Plan</h2>
                    <p className="text-center text-kerala-dark/70 mb-12 max-w-xl mx-auto">
                        Annual membership runs from April 1st to March 31st. Join today and be part of our vibrant community.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Individual Plan */}
                        <Card className="border-t-4 border-t-kerala-gold hover:shadow-xl transition-shadow relative overflow-hidden">
                            <div className="absolute top-0 right-0 bg-kerala-gold text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                POPULAR
                            </div>
                            <CardHeader className="text-center pb-2">
                                <CardTitle className="text-2xl text-kerala-green">Individual</CardTitle>
                                <CardDescription>For single adults (18+)</CardDescription>
                            </CardHeader>
                            <CardContent className="text-center">
                                <div className="mb-6">
                                    <span className="text-4xl font-bold text-kerala-dark">$20</span>
                                    <span className="text-kerala-dark/60">/year</span>
                                </div>
                                <ul className="space-y-3 text-left max-w-xs mx-auto mb-6">
                                    <li className="flex items-center gap-2">
                                        <Check className="h-5 w-5 text-green-600 shrink-0" />
                                        <span className="text-sm">Access to all community events</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check className="h-5 w-5 text-green-600 shrink-0" />
                                        <span className="text-sm">Vote in AGM</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check className="h-5 w-5 text-green-600 shrink-0" />
                                        <span className="text-sm">Member-only sports tournaments</span>
                                    </li>
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Link href="/register?plan=individual" className="w-full">
                                    <Button className="w-full" variant="outline">Select Individual</Button>
                                </Link>
                            </CardFooter>
                        </Card>

                        {/* Family Plan */}
                        <Card className="border-t-4 border-t-kerala-green hover:shadow-xl transition-shadow bg-green-50/30">
                            <CardHeader className="text-center pb-2">
                                <CardTitle className="text-2xl text-kerala-green">Family</CardTitle>
                                <CardDescription>Couples with children under 18</CardDescription>
                            </CardHeader>
                            <CardContent className="text-center">
                                <div className="mb-6">
                                    <span className="text-4xl font-bold text-kerala-dark">$40</span>
                                    <span className="text-kerala-dark/60">/year</span>
                                </div>
                                <ul className="space-y-3 text-left max-w-xs mx-auto mb-6">
                                    <li className="flex items-center gap-2">
                                        <Check className="h-5 w-5 text-green-600 shrink-0" />
                                        <span className="text-sm">Includes partner & children</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check className="h-5 w-5 text-green-600 shrink-0" />
                                        <span className="text-sm">2 Voting rights (Adults)</span>
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <Check className="h-5 w-5 text-green-600 shrink-0" />
                                        <span className="text-sm">Discounted family event tickets</span>
                                    </li>
                                </ul>
                            </CardContent>
                            <CardFooter>
                                <Link href="/register?plan=family" className="w-full">
                                    <Button className="w-full">Select Family</Button>
                                </Link>
                            </CardFooter>
                        </Card>
                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
}

function BenefitCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <Card className="text-center hover:bg-white/50 transition-colors border-none shadow-sm">
            <CardContent className="pt-6">
                <div className="mb-4 flex justify-center">{icon}</div>
                <h3 className="font-bold text-lg mb-2 text-kerala-dark">{title}</h3>
                <p className="text-sm text-kerala-dark/70 leading-relaxed">{description}</p>
            </CardContent>
        </Card>
    );
}
