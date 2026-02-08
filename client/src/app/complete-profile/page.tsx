"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import api from "@/utils/api";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Upload } from "lucide-react";

interface Child {
    name: string;
    dob: string;
}

export default function CompleteProfilePage() {
    const { user, isLoading } = useAuth();
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        phoneNumber: "",
        whatsappNumber: "",
        jobTitle: "",
        hobbies: "",
        dob: "",
        malayalamName: "",
        maritalStatus: "Single",
        partnerName: "",
        partnerDob: "",
        partnerJob: "",
        partnerPhone: "",
        specialNote: "",
        paymentReceiptUrl: "", // For now simple string or mock upload
    });

    const [children, setChildren] = useState<Child[]>([]);

    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/login?redirect=/complete-profile");
        }
    }, [user, isLoading, router]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const addChild = () => {
        setChildren([...children, { name: "", dob: "" }]);
    };

    const removeChild = (index: number) => {
        const newChildren = [...children];
        newChildren.splice(index, 1);
        setChildren(newChildren);
    };

    const updateChild = (index: number, field: keyof Child, value: string) => {
        const newChildren = [...children];
        newChildren[index][field] = value;
        setChildren(newChildren);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await api.put('/users/profile', {
                ...formData,
                children: children,
                // In a real app, upload file first then send URL. 
                // Here we might just send the form data.
            });

            // Update local user state if needed, or just redirect
            // Ideally we should update the user context to reflect the submission if we were tracking it there

            router.push("/pending-approval");
        } catch (error) {
            console.error("Failed to update profile", error);
            alert("Failed to update profile. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (isLoading || !user) return null;

    return (
        <div className="min-h-screen bg-kerala-cream flex flex-col">
            <Navbar />
            <main className="container mx-auto px-4 py-10 flex justify-center">
                <Card className="w-full max-w-3xl border-t-4 border-t-kerala-green shadow-lg">
                    <CardHeader>
                        <CardTitle className="text-2xl text-kerala-green">Complete Your Profile</CardTitle>
                        <p className="text-gray-600">Please provide your details to finalize your membership application.</p>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-8">

                            {/* Personal Details */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-serif font-bold text-kerala-dark border-b pb-2">Personal Details</h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <Input label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} required />
                                    <Input label="Malayalam Name" name="malayalamName" value={formData.malayalamName} onChange={handleChange} placeholder="Full name in Malayalam" />
                                    <Input label="Phone Number" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} required />
                                    <Input label="WhatsApp Number" name="whatsappNumber" value={formData.whatsappNumber} onChange={handleChange} />
                                    <Input label="Job Title" name="jobTitle" value={formData.jobTitle} onChange={handleChange} />
                                    <Input label="Hobbies" name="hobbies" value={formData.hobbies} onChange={handleChange} />
                                </div>
                            </div>

                            {/* Family Details */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-serif font-bold text-kerala-dark border-b pb-2">Family Information</h3>

                                <div>
                                    <label className="block text-sm font-medium text-kerala-dark mb-1">Marital Status</label>
                                    <select
                                        name="maritalStatus"
                                        value={formData.maritalStatus}
                                        onChange={handleChange}
                                        className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kerala-green"
                                    >
                                        <option value="Single">Single</option>
                                        <option value="Married">Married</option>
                                    </select>
                                </div>

                                {formData.maritalStatus === 'Married' && (
                                    <div className="bg-gray-50 p-4 rounded-lg space-y-4 border border-gray-200">
                                        <h4 className="font-medium text-kerala-green">Partner Details</h4>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <Input label="Partner Name" name="partnerName" value={formData.partnerName} onChange={handleChange} required />
                                            <Input label="Partner DOB" name="partnerDob" type="date" value={formData.partnerDob} onChange={handleChange} required />
                                            <Input label="Partner Job Title" name="partnerJob" value={formData.partnerJob} onChange={handleChange} />
                                            <Input label="Partner Phone" name="partnerPhone" value={formData.partnerPhone} onChange={handleChange} />
                                        </div>

                                        <div className="pt-2">
                                            <div className="flex justify-between items-center mb-2">
                                                <h4 className="font-medium text-kerala-green">Children</h4>
                                                <Button type="button" variant="outline" size="sm" onClick={addChild} className="gap-1">
                                                    <Plus className="h-4 w-4" /> Add Child
                                                </Button>
                                            </div>

                                            <div className="space-y-3">
                                                {children.map((child, index) => (
                                                    <div key={index} className="flex gap-3 items-end">
                                                        <div className="flex-1">
                                                            <Input
                                                                placeholder="Child's Name"
                                                                value={child.name}
                                                                onChange={(e) => updateChild(index, 'name', e.target.value)}
                                                            />
                                                        </div>
                                                        <div className="w-1/3">
                                                            <Input
                                                                type="date"
                                                                value={child.dob}
                                                                onChange={(e) => updateChild(index, 'dob', e.target.value)}
                                                            />
                                                        </div>
                                                        <Button type="button" variant="ghost" size="icon" onClick={() => removeChild(index)} className="text-red-500 hover:text-red-700 hover:bg-red-50">
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                ))}
                                                {children.length === 0 && <p className="text-sm text-gray-500 italic">No children added.</p>}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Membership & Payment */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-serif font-bold text-kerala-dark border-b pb-2">Membership Fee</h3>
                                <div className="bg-kerala-gold/10 p-4 rounded border border-kerala-gold/30">
                                    <p className="text-sm text-kerala-dark mb-2">
                                        Please transfer the membership fee to the following account:
                                    </p>
                                    <p className="font-mono font-bold text-lg mb-1">01-0234-5678901-00</p>
                                    <p className="text-sm mb-4">Ref: {user.name} / {user.email}</p>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-kerala-dark">Upload Receipt URL (or Transaction ID)</label>
                                        <Input
                                            name="paymentReceiptUrl"
                                            value={formData.paymentReceiptUrl}
                                            onChange={handleChange}
                                            placeholder="Paste image URL or enter transaction reference"
                                            required
                                        />
                                        <p className="text-xs text-gray-500">
                                            * In a production app, this would be a file upload. For now, please provide a link or reference.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Info */}
                            <div>
                                <label className="block text-sm font-medium text-kerala-dark mb-1">Special Note</label>
                                <textarea
                                    className="flex min-h-[100px] w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kerala-green"
                                    name="specialNote"
                                    value={formData.specialNote}
                                    onChange={handleChange}
                                    placeholder="Any other information you'd like to share..."
                                />
                            </div>

                            <div className="flex justify-end pt-4">
                                <Button type="submit" size="lg" disabled={submitting}>
                                    {submitting ? "Submitting Application..." : "Submit Application"}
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
