import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Calendar, Camera, Palette, Trophy, Users, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-kerala-cream">
      <Navbar />

      {/* Hero Section */}
      <section className="relative px-4 py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto max-w-5xl text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-kerala-green mb-6 tracking-tight animate-fade-in-up">
            Celebrating Kerala Culture <br />
            <span className="text-kerala-gold">in Timaru</span>
          </h1>
          <p className="text-lg md:text-xl text-kerala-dark/80 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-100">
            Welcome to the Timaru Malayalee Association. We are a vibrant community dedicated to preserving and sharing the rich traditions, arts, and festivals of Kerala, India.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-200">
            <Link href="/register">
              <Button size="lg" className="w-full sm:w-auto">
                Become a Member
              </Button>
            </Link>
            <Link href="/events">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Upcoming Events
              </Button>
            </Link>
          </div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-kerala-green rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-kerala-gold rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white/50 border-y border-kerala-gold/10">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-kerala-dark mb-4">Our Activities</h2>
            <p className="text-kerala-dark/70 max-w-2xl mx-auto">
              From cultural festivals to sports tournaments, we offer a wide range of activities for all ages.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-kerala-green">
              <CardHeader>
                <Palette className="h-10 w-10 text-kerala-gold mb-2" />
                <CardTitle className="text-xl">Creative Arts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-kerala-dark/70 mb-4">
                  Share your stories, poems, and artistic expressions with the community.
                </p>
                <Link href="/creative" className="text-sm font-medium text-kerala-green hover:underline flex items-center gap-1">
                  Read More <ArrowRight className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-kerala-gold">
              <CardHeader>
                <Calendar className="h-10 w-10 text-kerala-green mb-2" />
                <CardTitle className="text-xl">Cultural Events</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-kerala-dark/70 mb-4">
                  Join us for Onam, Vishu, Christmas, and other grand celebrations.
                </p>
                <Link href="/events" className="text-sm font-medium text-kerala-green hover:underline flex items-center gap-1">
                  View Events <ArrowRight className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-kerala-green">
              <CardHeader>
                <Camera className="h-10 w-10 text-kerala-gold mb-2" />
                <CardTitle className="text-xl">Gallery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-kerala-dark/70 mb-4">
                  Explore photos from our past events and community gatherings.
                </p>
                <Link href="/gallery" className="text-sm font-medium text-kerala-green hover:underline flex items-center gap-1">
                  View Gallery <ArrowRight className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-t-4 border-t-kerala-gold">
              <CardHeader>
                <Trophy className="h-10 w-10 text-kerala-green mb-2" />
                <CardTitle className="text-xl">Sports</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-kerala-dark/70 mb-4">
                  Participate in cricket, football, badminton, and other tournaments.
                </p>
                <Link href="/sports" className="text-sm font-medium text-kerala-green hover:underline flex items-center gap-1">
                  Join Team <ArrowRight className="h-3 w-3" />
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl bg-kerala-green rounded-2xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <Users className="h-16 w-16 mx-auto mb-6 text-kerala-gold opacity-80" />
            <h2 className="text-3xl font-serif font-bold mb-4 text-white">Join Our Community</h2>
            <p className="text-white/90 mb-8 max-w-xl mx-auto text-lg">
              Connect with fellow Malayalees, participate in events, and be part of our growing family in Timaru.
            </p>
            <div className="flex justify-center gap-4">
              <Link href="/register">
                <Button variant="secondary" size="lg" className="font-bold">
                  Register Now
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>

          {/* Pattern Overlay */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
