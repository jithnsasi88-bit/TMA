"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import api from "@/utils/api";
import { Save, RefreshCw } from "lucide-react";

interface SiteSettings {
    id?: number;
    siteName: string;
    logoUrl?: string;
    primaryColor?: string;
    secondaryColor?: string;
    contactEmail?: string;
    contactPhone?: string;
    address?: string;
    socialLinks?: {
        facebook?: string;
        instagram?: string;
        twitter?: string;
    };
}

export default function AdminSettingsPage() {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchSettings = async () => {
        try {
            const response = await api.get('/settings');
            setSettings(response.data);
        } catch (error) {
            console.error("Failed to fetch settings", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSettings();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await api.put('/settings', settings);
            alert("Settings saved successfully!");
        } catch (error) {
            alert("Failed to save settings");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div>Loading settings...</div>;
    if (!settings) return <div>Failed to load settings.</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-2xl font-bold text-gray-800 font-serif">Site Settings</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* General Settings */}
                <Card>
                    <CardHeader>
                        <CardTitle>General Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Site Name</label>
                            <input
                                type="text"
                                required
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                value={settings.siteName || ''}
                                onChange={e => setSettings({ ...settings, siteName: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL</label>
                            <input
                                type="url"
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                value={settings.logoUrl || ''}
                                onChange={e => setSettings({ ...settings, logoUrl: e.target.value })}
                            />
                            {settings.logoUrl && (
                                <div className="mt-2 p-2 border rounded bg-gray-50 inline-block">
                                    <img src={settings.logoUrl} alt="Logo Preview" className="h-12 object-contain" />
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Appearance */}
                <Card>
                    <CardHeader>
                        <CardTitle>Appearance (Colors)</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Primary Color (Hex)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        className="h-10 w-10 p-1 border border-gray-300 rounded cursor-pointer"
                                        value={settings.primaryColor || '#006A4E'}
                                        onChange={e => setSettings({ ...settings, primaryColor: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                        value={settings.primaryColor || ''}
                                        onChange={e => setSettings({ ...settings, primaryColor: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Secondary Color (Hex)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="color"
                                        className="h-10 w-10 p-1 border border-gray-300 rounded cursor-pointer"
                                        value={settings.secondaryColor || '#FFD700'}
                                        onChange={e => setSettings({ ...settings, secondaryColor: e.target.value })}
                                    />
                                    <input
                                        type="text"
                                        className="flex-1 p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                        value={settings.secondaryColor || ''}
                                        onChange={e => setSettings({ ...settings, secondaryColor: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Contact Info */}
                <Card>
                    <CardHeader>
                        <CardTitle>Contact Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label>
                                <input
                                    type="email"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={settings.contactEmail || ''}
                                    onChange={e => setSettings({ ...settings, contactEmail: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label>
                                <input
                                    type="text"
                                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                    value={settings.contactPhone || ''}
                                    onChange={e => setSettings({ ...settings, contactPhone: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                            <textarea
                                rows={3}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                value={settings.address || ''}
                                onChange={e => setSettings({ ...settings, address: e.target.value })}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Social Media */}
                <Card>
                    <CardHeader>
                        <CardTitle>Social Media Links</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label>
                            <input
                                type="url"
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                value={settings.socialLinks?.facebook || ''}
                                onChange={e => setSettings({
                                    ...settings,
                                    socialLinks: { ...settings.socialLinks, facebook: e.target.value }
                                })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label>
                            <input
                                type="url"
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-kerala-green focus:border-transparent"
                                value={settings.socialLinks?.instagram || ''}
                                onChange={e => setSettings({
                                    ...settings,
                                    socialLinks: { ...settings.socialLinks, instagram: e.target.value }
                                })}
                            />
                        </div>
                    </CardContent>
                </Card>

                <div className="flex justify-end">
                    <Button type="submit" disabled={saving} className="bg-kerala-green hover:bg-green-700 text-white min-w-[150px]">
                        {saving ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                        {saving ? 'Saving...' : 'Save Settings'}
                    </Button>
                </div>
            </form>
        </div>
    );
}
