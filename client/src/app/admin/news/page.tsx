"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import api from "@/utils/api";
import { Plus, Pencil, Trash2, Calendar } from "lucide-react";

interface NewsItem {
    id: number;
    title: string;
    content: string;
    date: string;
    imageUrl?: string;
}

export default function AdminNewsPage() {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(false);
    const [currentItem, setCurrentItem] = useState<Partial<NewsItem>>({});
    const [showModal, setShowModal] = useState(false);

    const fetchNews = async () => {
        try {
            const response = await api.get('/news');
            setNews(response.data);
        } catch (error) {
            console.error("Failed to fetch news", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNews();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (isEditing && currentItem.id) {
                await api.put(`/news/${currentItem.id}`, currentItem);
            } else {
                await api.post('/news', currentItem);
            }
            setShowModal(false);
            fetchNews();
            setCurrentItem({});
            setIsEditing(false);
        } catch (error) {
            alert("Failed to save news item");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Are you sure you want to delete this news item?")) return;
        try {
            await api.delete(`/news/${id}`);
            setNews(news.filter(n => n.id !== id));
        } catch (error) {
            alert("Failed to delete news item");
        }
    };

    const openEditModal = (item: NewsItem) => {
        setCurrentItem({
            ...item,
            date: new Date(item.date).toISOString().split('T')[0] // Format for input date
        });
        setIsEditing(true);
        setShowModal(true);
    };

    const openAddModal = () => {
        setCurrentItem({ date: new Date().toISOString().split('T')[0] });
        setIsEditing(false);
        setShowModal(true);
    };

    if (loading) return <div>Loading news...</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-800 font-serif">News & Announcements</h1>
                <Button onClick={openAddModal} className="bg-kerala-green hover:bg-green-700 text-white">
                    <Plus className="h-4 w-4 mr-2" /> Post News
                </Button>
            </div>

            <div className="space-y-4">
                {news.map((item) => (
                    <Card key={item.id} className="relative overflow-hidden group">
                        <CardContent className="p-6 flex flex-col md:flex-row gap-6">
                            {item.imageUrl && (
                                <div className="w-full md:w-48 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                                </div>
                            )}
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                                        <Calendar className="h-4 w-4" />
                                        {new Date(item.date).toLocaleDateString()}
                                    </div>
                                    <div className="flex gap-2">
                                        <button onClick={() => openEditModal(item)} className="p-2 text-gray-500 hover:text-blue-600 rounded-full hover:bg-blue-50">
                                            <Pencil className="h-4 w-4" />
                                        </button>
                                        <button onClick={() => handleDelete(item.id)} className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-red-50">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-600 line-clamp-2">{item.content}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-xl font-bold mb-4">{isEditing ? 'Edit News' : 'Post News'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.title || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, title: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                                <textarea
                                    required
                                    rows={5}
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.content || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, content: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                <input
                                    type="date"
                                    required
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={currentItem.date || ''}
                                    onChange={e => setCurrentItem({ ...currentItem, date: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Image URL (Optional)</label>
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
                                    {isEditing ? 'Save Changes' : 'Post News'}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
