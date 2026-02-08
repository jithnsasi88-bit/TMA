"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import api from "@/utils/api";
import { Plus, Users, Trophy } from "lucide-react";

interface SportsEvent {
    id: number;
    title: string;
    type: string;
    isTeamEvent: boolean;
    deadline: string;
}

interface Registration {
    id: number;
    teamName?: string;
    user: { name: string; email: string };
    createdAt: string;
}

export default function AdminSportsPage() {
    const [events, setEvents] = useState<SportsEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [registrations, setRegistrations] = useState<Registration[] | null>(null);
    const [viewingEventId, setViewingEventId] = useState<number | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        type: "Cricket",
        maxParticipants: 10,
        deadline: "",
        isTeamEvent: true
    });

    const fetchEvents = async () => {
        try {
            const response = await api.get('/sports');
            setEvents(response.data);
        } catch (error) {
            console.error("Failed to fetch sports", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/sports', {
                ...formData,
                deadline: new Date(formData.deadline).toISOString(),
                maxParticipants: parseInt(formData.maxParticipants as any),
                isTeamEvent: formData.isTeamEvent // Ensure boolean
            });
            alert("Tournament created successfully!");
            setShowCreateForm(false);
            fetchEvents();
            // Reset form...
        } catch (error) {
            alert("Failed to create tournament");
        }
    };

    const loadRegistrations = async (eventId: number) => {
        try {
            setViewingEventId(eventId);
            const response = await api.get(`/sports/${eventId}/registrations`);
            setRegistrations(response.data);
        } catch (error) {
            alert("Failed to load registrations");
        }
    };

    if (loading) return <div>Loading tournaments...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Sports Management</h1>
                <Button onClick={() => setShowCreateForm(!showCreateForm)} className="gap-2">
                    {showCreateForm ? "Cancel" : <><Plus className="h-4 w-4" /> Create Tournament</>}
                </Button>
            </div>

            {showCreateForm && (
                <Card className="mb-8 border-t-4 border-t-blue-500 animate-fade-in-up">
                    <CardHeader>
                        <CardTitle>Create Tournament</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleCreate} className="space-y-4">
                            <Input
                                label="Tournament Title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                            />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    className="w-full rounded-md border border-gray-300 p-2 text-sm focus:ring-2 focus:ring-kerala-green"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Type (e.g. Cricket, Football)"
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                    required
                                />
                                <Input
                                    label="Deadline"
                                    type="datetime-local"
                                    value={formData.deadline}
                                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={formData.isTeamEvent}
                                        onChange={(e) => setFormData({ ...formData, isTeamEvent: e.target.checked })}
                                        className="rounded text-kerala-green focus:ring-kerala-green"
                                    />
                                    <span className="text-sm font-medium">Team Event?</span>
                                </label>
                                <Input
                                    label="Max Participants/Teams"
                                    type="number"
                                    value={formData.maxParticipants}
                                    onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                                    required
                                    className="w-32"
                                />
                            </div>

                            <Button type="submit">Create Tournament</Button>
                        </form>
                    </CardContent>
                </Card>
            )}

            {/* Registrations View Modal/Panel */}
            {viewingEventId && registrations && (
                <Card className="mb-8 border-l-4 border-l-blue-500 animate-fade-in-up">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Registrations for Tournament #{viewingEventId}</CardTitle>
                        <Button variant="ghost" size="sm" onClick={() => { setViewingEventId(null); setRegistrations(null); }}>Close</Button>
                    </CardHeader>
                    <CardContent>
                        {registrations.length === 0 ? (
                            <p className="text-gray-500">No registrations yet.</p>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-4 py-2">Team Name</th>
                                            <th className="px-4 py-2">Captain</th>
                                            <th className="px-4 py-2">Email</th>
                                            <th className="px-4 py-2">Registered At</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {registrations.map(reg => (
                                            <tr key={reg.id} className="border-t border-gray-100">
                                                <td className="px-4 py-2 font-medium">{reg.teamName || 'Individual Entry'}</td>
                                                <td className="px-4 py-2">{reg.user.name}</td>
                                                <td className="px-4 py-2 text-gray-500">{reg.user.email}</td>
                                                <td className="px-4 py-2">{new Date(reg.createdAt).toLocaleDateString()}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            <div className="grid md:grid-cols-2 gap-6">
                {events.map((event) => (
                    <Card key={event.id}>
                        <CardHeader>
                            <CardTitle className="text-lg flex justify-between">
                                {event.title}
                                <span className="text-xs font-normal px-2 py-1 bg-gray-100 rounded-full">{event.type}</span>
                            </CardTitle>
                        </CardHeader>
                        <CardFooter className="pt-0">
                            <Button variant="outline" size="sm" className="w-full" onClick={() => loadRegistrations(event.id)}>
                                <Users className="h-4 w-4 mr-2" /> View Registrations
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
