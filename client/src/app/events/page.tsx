"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import api from "@/utils/api";
import Link from "next/link";
import { Calendar, MapPin, Clock } from "lucide-react";

interface Event {
    id: number;
    title: string;
    description: string;
    date: string;
    venue: string;
    bannerImage?: string;
}

export default function EventsPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get('/events');
                setEvents(response.data);
            } catch (error) {
                console.error("Failed to fetch events", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    return (
        <div className="min-h-screen bg-kerala-cream">
            <Navbar />
            <main className="container mx-auto px-4 py-10">
                <h1 className="text-3xl font-serif font-bold text-kerala-green mb-8">Upcoming Events</h1>

                {loading ? (
                    <div className="text-center py-20 text-kerala-green animate-pulse">Loading events...</div>
                ) : events.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 bg-white rounded-lg border border-dashed border-gray-300">
                        No upcoming events at the moment. Check back soon!
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {events.map((event) => (
                            <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-all group">
                                <div className="h-48 bg-gray-200 relative overflow-hidden">
                                    {/* Fallback image if bannerImage is missing or invalid */}
                                    <img
                                        src={event.bannerImage || "https://placehold.co/600x400/006A4E/white?text=TMA+Event"}
                                        alt={event.title}
                                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-xs font-bold text-kerala-green shadow-sm">
                                        {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle className="text-xl line-clamp-1">{event.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-2 text-sm text-gray-600 mb-6">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-4 w-4 text-kerala-gold" />
                                            <span>{new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-kerala-gold" />
                                            <span>{new Date(event.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-kerala-gold" />
                                            <span className="line-clamp-1">{event.venue}</span>
                                        </div>
                                    </div>

                                    <Link href={`/events/${event.id}`}>
                                        <Button className="w-full">View Details</Button>
                                    </Link>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
