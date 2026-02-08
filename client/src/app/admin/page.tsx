"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Users, Calendar, Image as ImageIcon, BookOpen, Star, TrendingUp } from "lucide-react";
import api from "@/utils/api";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Link from 'next/link';

interface DashboardStats {
    totalMembers: number;
    upcomingEvents: number;
    pendingPhotos: number;
    creativeSubmissions: number;
    sponsors: number;
    usersByMonth: { month: string; count: number }[];
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/admin/stats');
                setStats(response.data);
            } catch (error) {
                console.error("Failed to fetch dashboard stats", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;
    }

    if (!stats) {
        return <div className="p-8 text-center text-red-500">Failed to load dashboard data.</div>;
    }

    const statCards = [
        { label: "Total Members", value: stats.totalMembers, icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
        { label: "Upcoming Events", value: stats.upcomingEvents, icon: Calendar, color: "text-kerala-green", bg: "bg-green-100" },
        { label: "Pending Photos", value: stats.pendingPhotos, icon: ImageIcon, color: "text-purple-600", bg: "bg-purple-100" },
        { label: "Creative Pending", value: stats.creativeSubmissions, icon: BookOpen, color: "text-orange-600", bg: "bg-orange-100" },
        { label: "Active Sponsors", value: stats.sponsors, icon: Star, color: "text-yellow-600", bg: "bg-yellow-100" },
    ];

    // Format chart data
    const chartData = stats.usersByMonth.map(item => ({
        name: new Date(item.month).toLocaleDateString('default', { month: 'short', year: '2-digit' }),
        members: item.count
    })).reverse();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <h1 className="text-3xl font-bold text-gray-800 font-serif">Dashboard Overview</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {statCards.map((stat, index) => (
                    <Card key={index} className="border-none shadow-sm hover:shadow-md transition-shadow duration-200">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                                    <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                                </div>
                                <div className={`p-3 rounded-full ${stat.bg} ${stat.color}`}>
                                    <stat.icon className="h-6 w-6" />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Main Chart */}
                <Card className="lg:col-span-2 border-none shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-gray-500" />
                            Member Growth
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ fill: 'rgba(0,0,0,0.05)' }}
                                />
                                <Bar dataKey="members" fill="#006A4E" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card className="border-none shadow-sm bg-kerala-gold/10">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Link href="/admin/users" className="block p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all text-sm font-medium text-gray-700 flex items-center justify-between group">
                            Verify New Members
                            <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                        <Link href="/admin/events" className="block p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all text-sm font-medium text-gray-700 flex items-center justify-between group">
                            Create New Event
                            <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                        <Link href="/admin/news" className="block p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all text-sm font-medium text-gray-700 flex items-center justify-between group">
                            Post Announcement
                            <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                        <Link href="/admin/gallery" className="block p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all text-sm font-medium text-gray-700 flex items-center justify-between group">
                            Approve Photos
                            <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
                        </Link>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
