"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import api from "@/utils/api";
import { User, Calendar } from "lucide-react";
import Image from "next/image";

interface Member {
    id: number;
    name: string;
    profile?: {
        malayalamName?: string;
        profilePicture?: string;
        bio?: string;
    };
    membership?: {
        startDate?: string;
    };
}

export default function MembersPage() {
    const [members, setMembers] = useState<Member[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMembers = async () => {
            try {
                const response = await api.get('/users/public');
                setMembers(response.data);
            } catch (error) {
                console.error("Failed to fetch members", error);
            } finally {
                setLoading(false);
            }
        };

        fetchMembers();
    }, []);

    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />

            {/* Hero Section */}
            <section className="bg-kerala-green text-white py-16 px-4">
                <div className="container mx-auto text-center animate-fade-in-up">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Community</h1>
                    <p className="text-lg max-w-2xl mx-auto opacity-90">
                        Meet the vibrant members of the Timaru Malayalee Association.
                    </p>
                </div>
            </section>

            <main className="flex-1 container mx-auto px-4 py-12">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-20 space-y-4 animate-pulse">
                        <div className="w-12 h-12 border-4 border-kerala-green border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-kerala-green font-medium">Loading members...</p>
                    </div>
                ) : (
                    <Card className="max-w-5xl mx-auto overflow-hidden shadow-lg border-t-4 border-t-kerala-gold animate-fade-in-up delay-100">
                        <CardHeader className="bg-white border-b border-gray-100">
                            <CardTitle className="text-xl text-kerala-dark flex items-center justify-between">
                                <span>Active Members</span>
                                <span className="text-sm font-normal bg-kerala-green/10 text-kerala-green px-3 py-1 rounded-full">
                                    {members.length} Members
                                </span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-kerala-cream/50 text-kerala-dark/70 text-sm font-medium">
                                        <tr>
                                            <th className="px-6 py-4 text-left">Member</th>
                                            <th className="px-6 py-4 text-left">Malayalam Name</th>
                                            <th className="px-6 py-4 text-left hidden md:table-cell">Joined</th>
                                            <th className="px-6 py-4 text-left hidden lg:table-cell">About</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {members.map((member, index) => (
                                            <tr
                                                key={member.id}
                                                className="hover:bg-kerala-cream/20 transition-colors group"
                                                style={{ animationDelay: `${index * 50}ms` }}
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-gray-200 border border-gray-100 shrink-0">
                                                            {member.profile?.profilePicture ? (
                                                                <Image
                                                                    src={member.profile.profilePicture}
                                                                    alt={member.name}
                                                                    fill
                                                                    className="object-cover"
                                                                />
                                                            ) : (
                                                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                                    <User className="w-5 h-5" />
                                                                </div>
                                                            )}
                                                        </div>
                                                        <span className="font-medium text-kerala-dark group-hover:text-kerala-green transition-colors">
                                                            {member.name}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-kerala-dark/80 font-serif">
                                                    {member.profile?.malayalamName || "-"}
                                                </td>
                                                <td className="px-6 py-4 text-gray-500 text-sm hidden md:table-cell">
                                                    {member.membership?.startDate ? (
                                                        <div className="flex items-center gap-2">
                                                            <Calendar className="w-4 h-4 text-gray-400" />
                                                            {new Date(member.membership.startDate).getFullYear()}
                                                        </div>
                                                    ) : "-"}
                                                </td>
                                                <td className="px-6 py-4 text-gray-500 text-sm hidden lg:table-cell max-w-xs truncate">
                                                    {member.profile?.bio || "-"}
                                                </td>
                                            </tr>
                                        ))}
                                        {members.length === 0 && (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">
                                                    No active members found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </main>
            <Footer />
        </div>
    );
}
