"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import api from "@/utils/api";
import { Plus, Pencil, Trash2, GripVertical } from "lucide-react";

interface CommitteeMember {
    id: number;
    name: string;
    role: string;
    year: string;
    imageUrl?: string;
    order: number;
}

export default function AdminCommitteePage() {
    const [members, setMembers] = useState<CommitteeMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [year, setYear] = useState(new Date().getFullYear().toString());
    const [isEditing, setIsEditing] = useState(false);
    const [currentItem, setCurrentItem] = useState<Partial<CommitteeMember>>({});
    const [showModal, setShowModal] = useState(false);

    const fetchMembers = async () => {
        setLoading(true);
        try {
            const response = await api.get(`/committee?year=${year}`);
            setMembers(response.data);
        } catch (error) {
            console.error("Failed to fetch committee members", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMembers();
    }, [year]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (isEditing && currentItem.id) {
                await api.put(`/committee/${currentItem.id}`, currentItem);
            } else {
                await api.post('/committee', { ...currentItem, year });
            }
            setShowModal(false);
            fetchMembers();
            setCurrentItem({});
            setIsEditing(false);
        } catch (error) {
            alert("Failed to save committee member");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this member?")) return;
        try {
            await api.delete(`/committee/${id}`);
            setMembers(members.filter(m => m.id !== id));
        } catch (error) {
            alert("Failed to delete member");
        }
    };

    const openEditModal = (member: CommitteeMember) => {
        setCurrentItem(member);
        setIsEditing(true);
        setShowModal(true);
    };

    const openAddModal = () => {
        setCurrentItem({ year, order: members.length + 1 });
        setIsEditing(false);
        setShowModal(true);
    };

    // Generate years for filter dropdown (e.g. 2024, 2025, 2026)
    const years = Array.from({ length: 5 }, (_, i) => (new Date().getFullYear() - 1 + i).toString());

    if (loading && !members.length) return <div className="p-8">Loading committee members...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 font-serif">Committee Members</h1>
                    <p className="text-sm text-gray-500">Manage the executive committee for each year.</p>
                </div>
                <div className="flex items-center gap-4">
                    <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent bg-white"
                    >
                        {years.map(y => <option key={y} value={y}>Year {y}</option>)}
                    </select>
                    <Button onClick={openAddModal} className="bg-kerala-green hover:bg-green-700 text-white">
                        <Plus className="h-4 w-4 mr-2" /> Add Member
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {members.map((member) => (
                    <Card key={member.id} className="relative group hover:shadow-md transition-shadow">
                        <CardContent className="p-6 text-center">
                            <div className="w-24 h-24 mx-auto mb-4 relative rounded-full overflow-hidden bg-gray-100 border-2 border-white shadow-sm">
                                {member.imageUrl ? (
                                    <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold text-xl">
                                        {member.name.charAt(0)}
                                    </div>
                                )}
                            </div>

                            <h3 className="font-bold text-lg text-gray-800 mb-1">{member.name}</h3>
                            <p className="text-kerala-green font-medium text-sm mb-4">{member.role}</p>

                            <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                <button onClick={() => openEditModal(member)} className="p-2 text-gray-500 hover:text-blue-600 bg-white rounded-full shadow-sm hover:shadow">
                                    <Pencil className="h-3 w-3" />
                                </button>
                                <button onClick={() => handleDelete(member.id)} className="p-2 text-gray-500 hover:text-red-600 bg-white rounded-full shadow-sm hover:shadow">
                                    <Trash2 className="h-3 w-3" />
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {members.length === 0 && !loading && (
                <div className="text-center py-12 text-gray-500 bg-gray-50 rounded-lg border border-dashed border-gray-300">
                    No committee members found for {year}.
                    <br />
                    <button onClick={openAddModal} className="text-kerala-green hover:underline mt-2">Add the first member</button>
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
                        <h2 className="text-xl font-bold mb-4">{isEditing ? 'Edit Member' : 'Add Committee Member'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.name || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. President, Secretary"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.role || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, role: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
                                <input
                                    type="number"
                                    required
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.order || 0}
                                    onChange={e => setCurrentItem({ ...currentItem, order: parseInt(e.target.value) })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL (Optional)</label>
                                <input
                                    type="url"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.imageUrl || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, imageUrl: e.target.value })}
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
                                    {isEditing ? 'Save Changes' : 'Add Member'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
