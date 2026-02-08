"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import api from "@/utils/api";
import { Plus, MapPin, Users, Clock } from "lucide-react";

interface Event {
    id: number;
    title: string;
    date: string;
    location: string;
    description: string;
    imageUrl?: string;
    ticketPrice?: number;
    memberPrice?: number;
    childPrice?: number;
    capacity?: number;
}

export default function AdminEventsPage() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'ALL' | 'UPCOMING' | 'PAST'>('UPCOMING');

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

    useEffect(() => {
        fetchEvents();
    }, []);

    const filteredEvents = events.filter(event => {
        const eventDate = new Date(event.date);
        const now = new Date();
        now.setHours(0, 0, 0, 0);

        if (filter === 'UPCOMING') return eventDate >= now;
        if (filter === 'PAST') return eventDate < now;
        return true;
    });

    filteredEvents.sort((a, b) => {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        return filter === 'PAST' ? dateB - dateA : dateA - dateB;
    });

    if (loading) return <div>Loading events...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800 font-serif">Event Management</h1>
                <Button className="bg-kerala-green hover:bg-green-700 text-white">
                    <Plus className="h-4 w-4 mr-2" /> Create Event
                </Button>
            </div>

            {/* Filter Tabs */}
            <div className="flex border-b border-gray-200">
                <button
                    onClick={() => setFilter('UPCOMING')}
                    className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${filter === 'UPCOMING'
                            ? "border-kerala-green text-kerala-green"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                >
                    Upcoming Events
                </button>
                <button
                    onClick={() => setFilter('PAST')}
                    className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${filter === 'PAST'
                            ? "border-gray-500 text-gray-800"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                >
                    Past Events
                </button>
                <button
                    onClick={() => setFilter('ALL')}
                    className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${filter === 'ALL'
                            ? "border-blue-500 text-blue-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                >
                    All Events
                </button>
            </div>

            <div className="space-y-4">
                {filteredEvents.length === 0 ? (
                    <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                        No {filter.toLowerCase()} events found.
                    </div>
                ) : (
                    filteredEvents.map((event) => (
                        <Card key={event.id} className="overflow-hidden group hover:shadow-md transition-shadow">
                            <CardContent className="p-0 flex flex-col md:flex-row">
                                {/* Date Box */}
                                <div className="bg-gray-100 w-full md:w-32 p-4 flex flex-col items-center justify-center text-center border-r border-gray-100">
                                    <span className="text-sm font-bold text-kerala-green uppercase">
                                        {new Date(event.date).toLocaleDateString('default', { month: 'short' })}
                                    </span>
                                    <span className="text-3xl font-bold text-gray-800">
                                        {new Date(event.date).getDate()}
                                    </span>
                                    <span className="text-xs text-gray-500">
                                        {new Date(event.date).getFullYear()}
                                    </span>
                                    <div className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                                        <Clock className="h-3 w-3" />
                                        {new Date(event.date).toLocaleTimeString('default', { hour: '2-digit', minute: '2-digit' })}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
                                        <div className="flex gap-2">
                                            <span className={`text-xs px-2 py-1 rounded-full ${new Date(event.date) < new Date() ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-700'
                                                }`}>
                                                {new Date(event.date) < new Date() ? 'Completed' : 'Upcoming'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-8 mb-4 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-gray-400" />
                                            {event.location}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Users className="h-4 w-4 text-gray-400" />
                                            Target Capacity: {event.capacity || 'N/A'}
                                        </div>
                                    </div>

                                    {/* Fee Details Section */}
                                    <div className="bg-gray-50 rounded-lg p-3 text-sm grid grid-cols-3 gap-4 border border-gray-100">
                                        <div>
                                            <span className="block text-xs text-gray-400">General Entry</span>
                                            <span className="font-semibold text-gray-800">${event.ticketPrice || 0}</span>
                                        </div>
                                        <div>
                                            <span className="block text-xs text-gray-400">Member Price</span>
                                            <span className="font-semibold text-kerala-green">${event.memberPrice || 0}</span>
                                        </div>
                                        <div>
                                            <span className="block text-xs text-gray-400">Child Price</span>
                                            <span className="font-semibold text-gray-800">${event.childPrice || 0}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="p-4 flex flex-row md:flex-col justify-center gap-2 border-t md:border-t-0 md:border-l border-gray-100 bg-gray-50/50">
                                    <Button variant="outline" size="sm" className="w-full">Edit</Button>
                                    <Button variant="outline" size="sm" className="w-full text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200">Delete</Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}
