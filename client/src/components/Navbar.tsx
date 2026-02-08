"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "./ui/Button";
import { Menu, X } from "lucide-react";
import { cn } from "./ui/Button";
import { useAuth } from "@/context/AuthContext";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#about", label: "About" },
    { href: "/events", label: "Events" },
    { href: "/gallery", label: "Gallery" },
    { href: "/creative", label: "Creative" },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-kerala-gold/20 bg-kerala-cream/80 backdrop-blur-md">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-kerala-green font-serif tracking-tight">
                            TMA
                        </span>
                        <span className="hidden md:inline-block text-sm font-medium text-kerala-dark/80">
                            Timaru Malayalee Association
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-kerala-dark hover:text-kerala-green transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="flex items-center gap-2 border-l border-kerala-gold/30 pl-6">
                            {user ? (
                                <>
                                    <Link href={user.role === 'ADMIN' ? "/admin" : "/dashboard"}>
                                        <Button variant="ghost" size="sm">
                                            {user.role === 'ADMIN' ? 'Admin Panel' : 'Dashboard'}
                                        </Button>
                                    </Link>
                                    <Button variant="outline" size="sm" onClick={logout}>
                                        Logout
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Link href="/login">
                                        <Button variant="ghost" size="sm">
                                            Login
                                        </Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button size="sm">
                                            Join Us
                                        </Button>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-kerala-dark hover:text-kerala-green"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden border-t border-kerala-gold/20 bg-kerala-cream p-4 space-y-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="block text-base font-medium text-kerala-dark hover:text-kerala-green py-2"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className="pt-4 border-t border-kerala-gold/10 flex flex-col gap-2">
                        {user ? (
                            <>
                                <Link href={user.role === 'ADMIN' ? "/admin" : "/dashboard"} onClick={() => setIsOpen(false)}>
                                    <Button variant="ghost" className="w-full justify-start">
                                        {user.role === 'ADMIN' ? 'Admin Panel' : 'Dashboard'}
                                    </Button>
                                </Link>
                                <Button variant="outline" className="w-full" onClick={() => { logout(); setIsOpen(false); }}>
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" onClick={() => setIsOpen(false)}>
                                    <Button variant="ghost" className="w-full justify-start">
                                        Login
                                    </Button>
                                </Link>
                                <Link href="/register" onClick={() => setIsOpen(false)}>
                                    <Button className="w-full">Join Us</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
