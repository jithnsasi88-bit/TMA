"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import api from "@/utils/api";
import { useAuth } from "@/context/AuthContext";
import { Trophy, Users, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";

interface SportsEvent {
    id: number;
    title: string;
    type: string;
    isTeamEvent: boolean;
    maxParticipants: number;
    deadline: string;
}

export default function SportsPage() {
    const [events, setEvents] = useState<SportsEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const router = useRouter();

    // Registration state
    const [selectedEvent, setSelectedEvent] = useState<number | null>(null);
    const [teamName, setTeamName] = useState("");
    const [registering, setRegistering] = useState(false);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await api.get('/sports');
                setEvents(response.data);
            } catch (error) {
                console.error("Failed to fetch sports events", error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const handleRegister = async (eventId: number, isTeamEvent: boolean) => {
        if (!user) {
            router.push(`/login?redirect=/sports`);
            return;
        }

        if (isTeamEvent && !teamName) {
            alert("Please enter a team name to register.");
            return;
        }

        setRegistering(true);
        try {
            await api.post(`/sports/${eventId}/register`, { teamName });
            alert("Successfully registered for the tournament!");
            setSelectedEvent(null);
            setTeamName("");
        } catch (error: any) {
            alert(error.response?.data?.message || "Registration failed");
        } finally {
            setRegistering(false);
        }
    };

    return (
        <div className="min-h-screen bg-kerala-cream">
            <Navbar />
            <main className="container mx-auto px-4 py-10">
                <h1 className="text-3xl font-serif font-bold text-kerala-green mb-2">Sports Tournaments</h1>
                <p className="text-gray-600 mb-10">Join our leagues and compete with the best teams.</p>

                {loading ? (
                    <div className="text-center py-20 text-kerala-green animate-pulse">Loading tournaments...</div>
                ) : events.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 bg-white rounded-lg border border-dashed border-gray-300">
                        No active sports tournaments.
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {events.map((event) => (
                            <Card key={event.id} className="border-t-4 border-t-kerala-gold hover:shadow-lg transition-all">
                                <CardHeader>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-medium px-2 py-1 bg-kerala-gold/10 text-kerala-dark rounded-full">
                                            {event.type}
                                        </span>
                                        {event.deadline && (
                                            <span className="text-xs text-red-500 font-medium">
                                                Deadline: {new Date(event.deadline).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                    <CardTitle className="text-xl">{event.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-3 mb-6">
                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                            <Users className="h-4 w-4 text-kerala-green" />
                                            <span>{event.isTeamEvent ? "Team Event" : "Individual Event"}</span>
                                        </div>
                                        {event.maxParticipants && (
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Trophy className="h-4 w-4 text-kerala-green" />
                                                <span>Max Participants: {event.maxParticipants}</span>
                                            </div>
                                        )}
                                    </div>

                                    {selectedEvent === event.id ? (
                                        <div className="space-y-3 bg-gray-50 p-3 rounded-md animate-fade-in-up">
                                            {event.isTeamEvent && (
                                                <Input
                                                    placeholder="Enter Team Name"
                                                    value={teamName}
                                                    onChange={(e) => setTeamName(e.target.value)}
                                                    autoFocus
                                                    className="bg-white"
                                                />
                                            )}
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    className="w-full"
                                                    onClick={() => handleRegister(event.id, event.isTeamEvent)}
                                                    disabled={registering}
                                                >
                                                    {registering ? "..." : "Confirm"}
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    onClick={() => { setSelectedEvent(null); setTeamName(""); }}
                                                >
                                                    Cancel
                                                </Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <Button
                                            className="w-full"
                                            onClick={() => setSelectedEvent(event.id)}
                                        >
                                            Register Now
                                        </Button>
                                    )}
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
