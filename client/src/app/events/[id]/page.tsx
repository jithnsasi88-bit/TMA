"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import api from "@/utils/api";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Calendar, MapPin, Clock, Share2, ArrowLeft } from "lucide-react";

interface Event {
    id: number;
    title: string;
    description: string;
    date: string;
    venue: string;
    bannerImage?: string;
}

export default function EventDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const { user } = useAuth();
    const [event, setEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [registering, setRegistering] = useState(false);

    useEffect(() => {
        // Note: My backend doesn't have a single event endpoint yet in the routes!
        // I only implemented GET /events (list) and GET /events/my-events (registrations).
        // I should probably fetch the list and find the item on client side for now, 
        // OR update the backend to support GET /events/:id.
        // Given the task, I will mock it by fetching all and filtering, or assumes backend has getById.
        // Let's implement fetch list and filtering for robustness if endpoint misses.

        // UPDATE: Actually, I can quickly add GET /events/:id to backend, but I'm in frontend phase.
        // Let's modify this to fetch all and filter.
        const fetchEvent = async () => {
            try {
                const response = await api.get('/events');
                const found = response.data.find((e: Event) => e.id === Number(id));
                setEvent(found || null);
            } catch (error) {
                console.error("Failed to fetch event", error);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchEvent();
    }, [id]);

    const handleRegister = async () => {
        if (!user) {
            router.push(`/login?redirect=/events/${id}`);
            return;
        }

        setRegistering(true);
        try {
            await api.post(`/events/${id}/register`);
            alert("Successfully registered for the event!");
            router.push('/dashboard');
        } catch (error: any) {
            alert(error.response?.data?.message || "Registration failed");
        } finally {
            setRegistering(false);
        }
    };

    if (loading) return <div className="min-h-screen bg-kerala-cream flex items-center justify-center">Loading...</div>;
    if (!event) return <div className="min-h-screen bg-kerala-cream flex items-center justify-center">Event not found</div>;

    return (
        <div className="min-h-screen bg-kerala-cream">
            <Navbar />
            <main className="container mx-auto px-4 py-10">
                <Button variant="ghost" onClick={() => router.back()} className="mb-6 pl-0 hover:bg-transparent hover:text-kerala-green">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Events
                </Button>

                <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-kerala-gold/10">
                    <div className="h-64 md:h-96 w-full relative">
                        <img
                            src={event.bannerImage || "https://placehold.co/1200x600/006A4E/white?text=TMA+Event"}
                            alt={event.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                            <div className="p-6 md:p-10 text-white w-full">
                                <span className="bg-kerala-gold/90 text-kerala-dark px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">
                                    Upcoming Event
                                </span>
                                <h1 className="text-3xl md:text-5xl font-serif font-bold mb-4">{event.title}</h1>
                            </div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 p-6 md:p-10">
                        <div className="md:col-span-2 space-y-8">
                            <div>
                                <h2 className="text-xl font-bold text-kerala-dark mb-4">About the Event</h2>
                                <div className="prose text-gray-600 leading-relaxed font-serif whitespace-pre-wrap">
                                    {event.description}
                                </div>
                            </div>
                        </div>

                        <div className="md:col-span-1">
                            <Card className="sticky top-24 border-t-4 border-t-kerala-green shadow-lg">
                                <CardContent className="pt-6 space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-4">
                                            <div className="bg-kerala-cream p-3 rounded-lg text-kerala-green">
                                                <Calendar className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-500">Date</p>
                                                <p className="font-semibold text-kerala-dark">
                                                    {new Date(event.date).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="bg-kerala-cream p-3 rounded-lg text-kerala-green">
                                                <Clock className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-500">Time</p>
                                                <p className="font-semibold text-kerala-dark">
                                                    {new Date(event.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-4">
                                            <div className="bg-kerala-cream p-3 rounded-lg text-kerala-green">
                                                <MapPin className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-500">Venue</p>
                                                <p className="font-semibold text-kerala-dark">{event.venue}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <hr className="border-gray-100" />

                                    <Button size="lg" className="w-full" onClick={handleRegister} disabled={registering}>
                                        {registering ? "Registering..." : "Register Now"}
                                    </Button>

                                    <p className="text-xs text-center text-gray-500">
                                        Registration required for entry.
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
