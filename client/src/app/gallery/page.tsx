"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import api from "@/utils/api";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { Upload } from "lucide-react";
import Link from "next/link";

interface GalleryItem {
    id: number;
    imageUrl: string;
    caption: string;
    uploadedBy: {
        name: string;
    };
}

export default function GalleryPage() {
    const [items, setItems] = useState<GalleryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchGallery = async () => {
            try {
                const response = await api.get('/gallery');
                setItems(response.data);
            } catch (error) {
                console.error("Failed to fetch gallery", error);
            } finally {
                setLoading(false);
            }
        };

        fetchGallery();
    }, []);

    return (
        <div className="min-h-screen bg-kerala-cream">
            <Navbar />
            <main className="container mx-auto px-4 py-10">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-kerala-green">Community Gallery</h1>
                        <p className="text-kerala-dark/70">Capturing moments and memories</p>
                    </div>
                    {user && (
                        <Link href="/gallery/upload">
                            <Button className="gap-2">
                                <Upload className="h-4 w-4" /> Upload Photo
                            </Button>
                        </Link>
                    )}
                </div>

                {loading ? (
                    <div className="text-center py-20 text-kerala-green animate-pulse">Loading gallery...</div>
                ) : items.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 bg-white rounded-lg border border-dashed border-gray-300">
                        No photos yet. Be the first to add one!
                    </div>
                ) : (
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                        {items.map((item) => (
                            <div key={item.id} className="break-inside-avoid relative group rounded-xl overflow-hidden shadow-md">
                                <img
                                    src={item.imageUrl}
                                    alt={item.caption || "Gallery Image"}
                                    className="w-full h-auto object-cover transition-transform group-hover:scale-105 duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                                    <p className="text-white font-medium line-clamp-2">{item.caption}</p>
                                    <p className="text-white/70 text-xs mt-1">By {item.uploadedBy.name}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
}
