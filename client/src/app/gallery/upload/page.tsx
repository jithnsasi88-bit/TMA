"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import api from "@/utils/api";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

export default function GalleryUploadPage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        imageUrl: "",
        caption: "",
    });

    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/login?redirect=/gallery/upload");
        }
    }, [user, isLoading, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/gallery', formData);
            alert("Photo submitted for approval!");
            router.push('/gallery');
        } catch (error) {
            console.error("Failed to upload photo", error);
            alert("Failed to upload photo. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (isLoading || !user) return null;

    return (
        <div className="min-h-screen bg-kerala-cream">
            <Navbar />
            <main className="container mx-auto px-4 py-10 flex justify-center">
                <Card className="w-full max-w-lg">
                    <CardHeader>
                        <CardTitle className="text-2xl text-kerala-green">Upload to Gallery</CardTitle>
                        <p className="text-gray-600">Share your best moments with the community.</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="Image URL"
                                value={formData.imageUrl}
                                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                required
                                placeholder="https://example.com/image.jpg"
                                type="url"
                            />
                            <p className="text-xs text-gray-500 -mt-4">
                                * Currently we only support external image URLs.
                            </p>

                            <Input
                                label="Caption"
                                value={formData.caption}
                                onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                                placeholder="Describe this moment..."
                            />

                            <div className="flex justify-end gap-3 pt-2">
                                <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
                                <Button type="submit" disabled={loading}>
                                    {loading ? "Uploading..." : "Submit Photo"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </main>
            <Footer />
        </div>
    );
}
