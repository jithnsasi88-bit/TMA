"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import api from "@/utils/api";
import { Plus, Pencil, Trash2, ExternalLink } from "lucide-react";

interface Sponsor {
    id: number;
    name: string;
    logoUrl: string;
    tier: string;
    websiteUrl?: string;
}

export default function AdminSponsorsPage() {
    const [sponsors, setSponsors] = useState<Sponsor[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentItem, setCurrentItem] = useState<Partial<Sponsor>>({});
    const [showModal, setShowModal] = useState(false);

    const fetchSponsors = async () => {
        try {
            const response = await api.get('/sponsors');
            setSponsors(response.data);
        } catch (error) {
            console.error("Failed to fetch sponsors", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSponsors();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (isEditing && currentItem.id) {
                await api.put(`/sponsors/${currentItem.id}`, currentItem);
            } else {
                await api.post('/sponsors', currentItem);
            }
            setShowModal(false);
            fetchSponsors();
            setCurrentItem({});
            setIsEditing(false);
        } catch (error) {
            alert("Failed to save sponsor");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this sponsor?")) return;
        try {
            await api.delete(`/sponsors/${id}`);
            setSponsors(sponsors.filter(s => s.id !== id));
        } catch (error) {
            alert("Failed to delete sponsor");
        }
    };

    const openEditModal = (sponsor: Sponsor) => {
        setCurrentItem(sponsor);
        setIsEditing(true);
        setShowModal(true);
    };

    const openAddModal = () => {
        setCurrentItem({ tier: "Gold" }); // Default tier
        setIsEditing(false);
        setShowModal(true);
    };

    if (loading) return <div>Loading sponsors...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800 font-serif">Sponsors Management</h1>
                <Button onClick={openAddModal} className="bg-kerala-green hover:bg-green-700 text-white">
                    <Plus className="h-4 w-4 mr-2" /> Add Sponsor
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sponsors.map((sponsor) => (
                    <Card key={sponsor.id} className="relative overflow-hidden group">
                        <div className={`absolute top-0 left-0 w-1 h-full ${sponsor.tier === 'Platinum' ? 'bg-slate-300' :
                                sponsor.tier === 'Gold' ? 'bg-yellow-400' : 'bg-orange-300'
                            }`} />
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="h-16 w-16 relative bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100 p-2">
                                    {sponsor.logoUrl ? (
                                        <img src={sponsor.logoUrl} alt={sponsor.name} className="max-h-full max-w-full object-contain" />
                                    ) : (
                                        <span className="text-xs text-gray-400">No Logo</span>
                                    )}
                                </div>
                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => openEditModal(sponsor)} className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-blue-50">
                                        <Pencil className="h-4 w-4" />
                                    </button>
                                    <button onClick={() => handleDelete(sponsor.id)} className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-red-50">
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <h3 className="font-bold text-lg text-gray-800 mb-1">{sponsor.name}</h3>
                            <div className="flex items-center gap-2 mb-3">
                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sponsor.tier === 'Platinum' ? 'bg-slate-100 text-slate-700' :
                                        sponsor.tier === 'Gold' ? 'bg-yellow-100 text-yellow-700' : 'bg-orange-100 text-orange-700'
                                    }`}>
                                    {sponsor.tier} Sponsor
                                </span>
                            </div>

                            {sponsor.websiteUrl && (
                                <a href={sponsor.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline flex items-center gap-1">
                                    Visit Website <ExternalLink className="h-3 w-3" />
                                </a>
                            )}
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                        <h2 className="text-xl font-bold mb-4">{isEditing ? 'Edit Sponsor' : 'Add New Sponsor'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.name || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL</label>
                                <input
                                    type="url"
                                    required
                                    placeholder="https://example.com/logo.png"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.logoUrl || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, logoUrl: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Tier</label>
                                    <select
                                        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                        value={currentItem.tier || 'Gold'}
                                        onChange={e => setCurrentItem({ ...currentItem, tier: e.target.value })}
                                    >
                                        <option value="Platinum">Platinum</option>
                                        <option value="Gold">Gold</option>
                                        <option value="Silver">Silver</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Website URL (Optional)</label>
                                <input
                                    type="url"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.websiteUrl || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, websiteUrl: e.target.value })}
                                />
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                                >
                                    Cancel
                                </button>
                                <Button type="submit" className="bg-kerala-green text-white">
                                    {isEditing ? 'Save Changes' : 'Create Sponsor'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
