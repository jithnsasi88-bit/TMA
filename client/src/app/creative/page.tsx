"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import api from "@/utils/api";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface Post {
    id: number;
    title: string;
    content: string;
    language: string;
    category: string;
    createdAt: string;
    author: {
        name: string;
    };
}

export default function CreativePage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await api.get('/posts');
                setPosts(response.data);
            } catch (error) {
                console.error("Failed to fetch posts", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <div className="min-h-screen bg-kerala-cream">
            <Navbar />
            <main className="container mx-auto px-4 py-10">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-kerala-green">Creative Thinking</h1>
                        <p className="text-kerala-dark/70">Stories, poems, and ideas from our community</p>
                    </div>
                    {user && (
                        <Link href="/creative/new">
                            <Button className="gap-2">
                                <Plus className="h-4 w-4" /> Share Your Work
                            </Button>
                        </Link>
                    )}
                </div>

                {loading ? (
                    <div className="text-center py-20 text-kerala-green animate-pulse">Loading creative works...</div>
                ) : posts.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 bg-white rounded-lg border border-dashed border-gray-300">
                        No posts found. Be the first to share your creativity!
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {posts.map((post) => (
                            <Card key={post.id} className="hover:shadow-md transition-shadow">
                                <CardHeader>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-xs font-medium px-2 py-1 bg-kerala-gold/10 text-kerala-dark rounded-full">
                                            {post.category}
                                        </span>
                                        <span className="text-xs text-gray-500">
                                            {new Date(post.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <CardTitle className="text-xl line-clamp-2">{post.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-600 line-clamp-4 mb-4 font-serif leading-relaxed">
                                        {post.content}
                                    </p>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-medium text-kerala-green italic">By {post.author.name}</span>
                                        <span className="text-gray-400 text-xs uppercase">{post.language}</span>
                                    </div>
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
