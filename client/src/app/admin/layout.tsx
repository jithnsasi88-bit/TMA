"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
    LayoutDashboard,
    Users,
    Calendar,
    Image as ImageIcon,
    BookOpen,
    Trophy,
    LogOut,
    Menu,
    X,
    Star,
    Newspaper,
    UserCheck,
    Settings
} from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, isLoading, logout } = useAuth();
    const router = useRouter();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        if (!isLoading) {
            if (!user || user.role !== 'ADMIN') {
                router.push('/dashboard');
            }
        }
    }, [user, isLoading, router]);

    if (isLoading || !user || user.role !== 'ADMIN') {
        return <div className="min-h-screen flex items-center justify-center bg-gray-100">Loading Admin Panel...</div>;
    }

    const navItems = [
        { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
        { href: "/admin/users", label: "Users & Members", icon: Users },
        { href: "/admin/events", label: "Events", icon: Calendar },
        { href: "/admin/gallery", label: "Gallery Moderation", icon: ImageIcon },
        { href: "/admin/creative", label: "Creative Approvals", icon: BookOpen },
        { href: "/admin/sports", label: "Sports Management", icon: Trophy },
        { href: "/admin/sponsors", label: "Sponsors", icon: Star },
        { href: "/admin/news", label: "News & Announcements", icon: Newspaper },
        { href: "/admin/committee", label: "Committee", icon: UserCheck },
        { href: "/admin/settings", label: "Site Settings", icon: Settings },
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-kerala-dark text-white transform transition-transform duration-200 ease-in-out md:translate-x-0 md:static
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
                <div className="h-full flex flex-col">
                    <div className="h-16 flex items-center px-6 border-b border-gray-700">
                        <h1 className="text-xl font-bold text-kerala-gold font-serif">TMA Admin</h1>
                    </div>

                    <nav className="flex-1 px-4 py-6 space-y-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-md text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
                                onClick={() => setSidebarOpen(false)}
                            >
                                <item.icon className="h-5 w-5" />
                                <span>{item.label}</span>
                            </Link>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-gray-700">
                        <button
                            onClick={logout}
                            className="flex items-center gap-3 px-3 py-2 text-gray-400 hover:text-white w-full transition-colors"
                        >
                            <LogOut className="h-5 w-5" />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Top Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8">
                    <button
                        className="md:hidden p-2 text-gray-600"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                    <div className="ml-auto flex items-center gap-4">
                        <span className="text-sm font-medium text-gray-600">Admin: {user.name}</span>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
