"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import api from "@/utils/api";
import { Check, X } from "lucide-react";

interface GalleryItem {
    id: number;
    imageUrl: string;
    caption: string;
    uploadedBy: {
        name: string;
        email: string;
    };
    createdAt: string;
}

export default function AdminGalleryPage() {
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPendingItems = async () => {
        try {
            const response = await api.get('/gallery/pending');
            setItems(response.data);
        } catch (error) {
            console.error("Failed to fetch pending images", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingItems();
    }, []);

    const handleStatusUpdate = async (id: number, status: 'APPROVED' | 'REJECTED') => {
        if (!confirm(`Are you sure you want to ${status} this image?`)) return;

        try {
            await api.patch(`/gallery/${id}/status`, { status });
            setItems(items.filter(i => i.id !== id));
        } catch (error) {
            alert("Failed to update status");
        }
    };

    if (loading) return <div>Loading pending images...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Gallery Moderation</h1>

            {items.length === 0 ? (
                <Card>
                    <CardContent className="py-8 text-center text-gray-500">
                        No pending images found.
                    </CardContent>
                </Card>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {items.map((item) => (
                        <Card key={item.id} className="overflow-hidden">
                            <div className="aspect-square relative bg-gray-100">
                                <img
                                    src={item.imageUrl}
                                    alt={item.caption}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <CardContent className="pt-4">
                                <p className="font-medium text-gray-800 line-clamp-2">{item.caption || "No caption"}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    By {item.uploadedBy.name} • {new Date(item.createdAt).toLocaleDateString()}
                                </p>
                            </CardContent>
                            <CardFooter className="flex justify-between gap-2 border-t border-gray-100 p-4">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="flex-1 text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200"
                                    onClick={() => handleStatusUpdate(item.id, 'REJECTED')}
                                >
                                    <X className="h-3 w-3 mr-1" /> Reject
                                </Button>
                                <Button
                                    size="sm"
                                    className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                    onClick={() => handleStatusUpdate(item.id, 'APPROVED')}
                                >
                                    <Check className="h-3 w-3 mr-1" /> Approve
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
