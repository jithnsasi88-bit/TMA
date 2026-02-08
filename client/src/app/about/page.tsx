"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/Card";
import { Users, BookOpen, Heart, Calendar } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <section className="relative py-20 bg-kerala-dark overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="https://placehold.co/1920x600/006A4E/FFFFFF?text=Kerala+Backwaters"
                        alt="Background"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center animate-fade-in-up">
                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Our Story</h1>
                    <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto">
                        Preserving the rich heritage of Kerala and fostering a sense of belonging for Malayalees in South Canterbury.
                    </p>
                </div>
            </section>

            <main className="flex-1 container mx-auto px-4 py-16">

                {/* Mission & Vision */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-20 animate-fade-in-up delay-100">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-serif font-bold text-kerala-green underline decoration-kerala-gold decoration-4 underline-offset-8">
                            Mission & Vision
                        </h2>
                        <p className="text-kerala-dark/80 leading-relaxed text-lg">
                            The Timaru Malayalee Association (TMA) was founded with a simple yet powerful vision: to create a home away from home for the Malayalee community in Timaru.
                        </p>
                        <p className="text-kerala-dark/80 leading-relaxed text-lg">
                            We strive to promote the cultural, social, and educational interests of Keralites, while also integrating with the wider New Zealand society. Through our events and initiatives, we aim to pass down our traditions to the next generation.
                        </p>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <Stat number="200+" label="Members" />
                            <Stat number="15+" label="Events/Year" />
                            <Stat number="2024" label="Established" />
                            <Stat number="1" label="Community" />
                        </div>
                    </div>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl border-4 border-white rotate-2 hover:rotate-0 transition-transform duration-500">
                        <Image
                            src="https://placehold.co/600x800/D4AF37/FFFFFF?text=Community+Gathering"
                            alt="Community Gathering"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Values */}
                <div className="mb-20 animate-fade-in-up delay-200">
                    <h2 className="text-3xl font-serif font-bold text-center text-kerala-green mb-12">Our Core Values</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <ValueCard
                            icon={<Heart className="h-8 w-8 text-kerala-gold" />}
                            title="Unity"
                            description="Standing together as one family, supporting each other through thick and thin."
                        />
                        <ValueCard
                            icon={<BookOpen className="h-8 w-8 text-kerala-gold" />}
                            title="Culture"
                            description="Celebrating our language, arts, festivals, and culinary traditions."
                        />
                        <ValueCard
                            icon={<Users className="h-8 w-8 text-kerala-gold" />}
                            title="Inclusivity"
                            description="Welcoming everyone and fostering friendships with the wider community."
                        />
                        <ValueCard
                            icon={<Calendar className="h-8 w-8 text-kerala-gold" />}
                            title="Service"
                            description="Giving back to society through charitable activities and volunteering."
                        />
                    </div>
                </div>

                {/* Committee */}
                <div className="animate-fade-in-up delay-300">
                    <h2 className="text-3xl font-serif font-bold text-center text-kerala-green mb-12">Executive Committee</h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        <MemberCard name="Arun Kumar" role="President" />
                        <MemberCard name="Priya Nair" role="Secretary" />
                        <MemberCard name="Joseph Thomas" role="Treasurer" />
                        <MemberCard name="Deepa Menon" role="Event Coordinator" />
                    </div>
                </div>

            </main>
            <Footer />
        </div>
    );
}

function Stat({ number, label }: { number: string, label: string }) {
    return (
        <div className="bg-kerala-cream border-l-4 border-l-kerala-green p-4 rounded shadow-sm">
            <div className="text-2xl font-bold text-kerala-green">{number}</div>
            <div className="text-sm text-kerala-dark/70">{label}</div>
        </div>
    );
}

function ValueCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <Card className="hover:shadow-lg transition-shadow bg-white/50 border-t-2 border-t-kerala-gold">
            <CardContent className="pt-6 text-center">
                <div className="mb-3 flex justify-center">{icon}</div>
                <h3 className="font-bold text-lg mb-2 text-kerala-dark">{title}</h3>
                <p className="text-sm text-kerala-dark/80">{description}</p>
            </CardContent>
        </Card>
    );
}

function MemberCard({ name, role }: { name: string, role: string }) {
    return (
        <div className="text-center group">
            <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-kerala-gold/30 group-hover:border-kerala-gold transition-colors">
                <Image
                    src={`https://placehold.co/200x200/006A4E/FFFFFF?text=${name.charAt(0)}`}
                    alt={name}
                    fill
                    className="object-cover"
                />
            </div>
            <h3 className="font-bold text-lg text-kerala-dark">{name}</h3>
            <p className="text-sm text-kerala-green font-medium">{role}</p>
        </div>
    );
}
