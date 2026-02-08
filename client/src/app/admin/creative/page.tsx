"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import api from "@/utils/api";
import { Check, X } from "lucide-react";

interface Post {
    id: number;
    title: string;
    content: string;
    category: string;
    author: {
        name: string;
        email: string;
    };
    createdAt: string;
}

export default function AdminCreativePage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPendingPosts = async () => {
        try {
            const response = await api.get('/posts/pending');
            setPosts(response.data);
        } catch (error) {
            console.error("Failed to fetch pending posts", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPendingPosts();
    }, []);

    const handleStatusUpdate = async (id: number, status: 'APPROVED' | 'REJECTED') => {
        if (!confirm(`Are you sure you want to ${status} this post?`)) return;

        try {
            await api.patch(`/posts/${id}/status`, { status });
            setPosts(posts.filter(p => p.id !== id));
        } catch (error) {
            alert("Failed to update status");
        }
    };

    if (loading) return <div>Loading pending posts...</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-6">Creative Writing Moderation</h1>

            {posts.length === 0 ? (
                <Card>
                    <CardContent className="py-8 text-center text-gray-500">
                        No pending submissions found.
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-6">
                    {posts.map((post) => (
                        <Card key={post.id} className="border-l-4 border-l-blue-500">
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="text-xs font-bold px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full mb-2 inline-block">
                                            {post.category}
                                        </span>
                                        <CardTitle className="text-xl">{post.title}</CardTitle>
                                        <p className="text-sm text-gray-500 mt-1">
                                            By {post.author.name} ({post.author.email}) on {new Date(post.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="bg-gray-50 p-4 rounded-md text-gray-700 whitespace-pre-wrap font-serif">
                                    {post.content}
                                </div>
                            </CardContent>
                            <CardFooter className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                                <Button
                                    variant="outline"
                                    className="text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200"
                                    onClick={() => handleStatusUpdate(post.id, 'REJECTED')}
                                >
                                    <X className="h-4 w-4 mr-2" /> Reject
                                </Button>
                                <Button
                                    className="bg-green-600 hover:bg-green-700 text-white"
                                    onClick={() => handleStatusUpdate(post.id, 'APPROVED')}
                                >
                                    <Check className="h-4 w-4 mr-2" /> Approve
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
