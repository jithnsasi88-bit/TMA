import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full border-t border-kerala-gold/20 bg-kerala-cream/50 py-12">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-8 md:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-kerala-green font-serif">TMA</h3>
                        <p className="text-sm text-kerala-dark/70">
                            Celebrating the rich culture and traditions of Kerala in Timaru, New Zealand.
                            Bringing the community together since 2024.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-kerala-dark mb-4">Community</h4>
                        <ul className="space-y-2 text-sm text-kerala-dark/70">
                            <li><Link href="/about" className="hover:text-kerala-green">About Us</Link></li>
                            <li><Link href="/events" className="hover:text-kerala-green">Events</Link></li>
                            <li><Link href="/gallery" className="hover:text-kerala-green">Gallery</Link></li>
                            <li><Link href="/sports" className="hover:text-kerala-green">Sports</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-kerala-dark mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-kerala-dark/70">
                            <li><Link href="/contact" className="hover:text-kerala-green">Contact Us</Link></li>
                            <li><Link href="/membership" className="hover:text-kerala-green">Membership</Link></li>
                            <li><Link href="/privacy" className="hover:text-kerala-green">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-kerala-green">Terms of Service</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-kerala-dark mb-4">Contact</h4>
                        <ul className="space-y-2 text-sm text-kerala-dark/70">
                            <li>Timaru, New Zealand</li>
                            <li>contact@tma.org.nz</li>
                            <li className="flex gap-4 mt-4">
                                {/* Social Icons placeholders */}
                                <div className="w-8 h-8 rounded-full bg-kerala-green/10 flex items-center justify-center text-kerala-green">F</div>
                                <div className="w-8 h-8 rounded-full bg-kerala-green/10 flex items-center justify-center text-kerala-green">I</div>
                                <div className="w-8 h-8 rounded-full bg-kerala-green/10 flex items-center justify-center text-kerala-green">W</div>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-kerala-gold/10 text-center text-xs text-kerala-dark/50">
                    © {new Date().getFullYear()} Timaru Malayalee Association. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
