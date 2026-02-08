"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import api from "@/utils/api";
import { Check, X, Shield, ShieldOff, AlertCircle } from "lucide-react";

interface User {
    id: number;
    name: string;
    email: string;
    role: 'USER' | 'ADMIN';
    membershipStatus?: 'ACTIVE' | 'INACTIVE' | 'PENDING' | 'EXPIRED' | 'REJECTED';
    profile?: {
        phoneNumber?: string | null;
        malayalamName?: string | null;
    } | null;
}

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'APPROVED' | 'PENDING' | 'INCOMPLETE'>('APPROVED');

    const fetchUsers = async () => {
        setLoading(true);
        try {
            // Fetch all users - backend should return profile and membership data
            const response = await api.get('/users');
            // Note: We might need to update the backend endpoint to return everything needed if /users doesn't
            // Current /users endpoint returns basic info. Let's assume we update it or use a new one.
            // Actually, let's use the existing /users endpoint but ensure it returns profile data.
            // If it doesn't, we should update the controller.
            // Checking previous controller code... userController.getAllUsers returns id, name, email, role, membership status.
            // It DOES NOT return profile. We need to update userController.getAllUsers to include profile check.
            setUsers(response.data);
        } catch (error) {
            console.error("Failed to fetch users", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleRoleUpdate = async (userId: number, currentRole: string) => {
        if (!confirm(`Are you sure you want to change this user's role?`)) return;

        const newRole = currentRole === 'ADMIN' ? 'USER' : 'ADMIN';
        try {
            await api.put(`/users/${userId}/role`, { role: newRole });
            setUsers(users.map(u => u.id === userId ? { ...u, role: newRole } : u));
        } catch (error) {
            alert("Failed to update role");
        }
    };

    const handleMembershipUpdate = async (userId: number, status: string) => {
        try {
            await api.put(`/membership/${userId}/status`, { status });
            setUsers(users.map(u => u.id === userId ? { ...u, membershipStatus: status as any } : u));
        } catch (error) {
            alert("Failed to update membership status");
        }
    };

    const handleDeleteUser = async (userId: number) => {
        if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
        try {
            await api.delete(`/users/${userId}`); // Need to ensure this endpoint exists or create it
            setUsers(users.filter(u => u.id !== userId));
        } catch (error) {
            alert("Failed to delete user");
        }
    }

    // Filter Logic
    const filteredUsers = users.filter(user => {
        const isProfileComplete = !!user.profile?.phoneNumber; // Simple check

        if (activeTab === 'APPROVED') {
            return user.membershipStatus === 'ACTIVE';
        } else if (activeTab === 'PENDING') {
            // Pending members who HAVE filled their profile
            return user.membershipStatus === 'PENDING' && isProfileComplete;
        } else if (activeTab === 'INCOMPLETE') {
            // Pending members who have NOT filled their profile OR explicitly 'INACTIVE' if we consider that incomplete?
            // User requested "incomplete registration". Usually means they didn't finish the wizard.
            return user.membershipStatus === 'PENDING' && !isProfileComplete;
        }
        return false;
    });

    if (loading) return <div className="p-8 text-center text-gray-500">Loading users...</div>;

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800 font-serif">Member Management</h1>

            {/* Tabs */}
            <div className="flex border-b border-gray-200">
                <button
                    onClick={() => setActiveTab('APPROVED')}
                    className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'APPROVED'
                        ? "border-kerala-green text-kerala-green"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                >
                    Approved Members
                </button>
                <button
                    onClick={() => setActiveTab('PENDING')}
                    className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'PENDING'
                        ? "border-yellow-500 text-yellow-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                >
                    Pending Approval
                    {users.filter(u => u.membershipStatus === 'PENDING' && !!u.profile?.phoneNumber).length > 0 && (
                        <span className="ml-2 bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded-full">
                            {users.filter(u => u.membershipStatus === 'PENDING' && !!u.profile?.phoneNumber).length}
                        </span>
                    )}
                </button>
                <button
                    onClick={() => setActiveTab('INCOMPLETE')}
                    className={`px-6 py-3 text-sm font-medium transition-colors border-b-2 ${activeTab === 'INCOMPLETE'
                        ? "border-red-500 text-red-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                        }`}
                >
                    Incomplete Registration
                </button>
            </div>

            <Card className="border-none shadow-sm">
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-gray-50 text-gray-700 font-medium border-b border-gray-100">
                                <tr>
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                            No users found in this category.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredUsers.map((user) => (
                                        <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-900">{user.name}</div>
                                                {user.profile?.malayalamName && (
                                                    <div className="text-xs text-gray-400">{user.profile.malayalamName}</div>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-gray-500">{user.email}</td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.membershipStatus === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                                                    user.membershipStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-red-100 text-red-800'
                                                    }`}>
                                                    {user.membershipStatus || 'INACTIVE'}
                                                </span>
                                                {user.role === 'ADMIN' && (
                                                    <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                                        ADMIN
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                {/* Role Toggle for Global Admin */}
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    title={`Make ${user.role === 'ADMIN' ? 'User' : 'Admin'}`}
                                                    onClick={() => handleRoleUpdate(user.id, user.role)}
                                                >
                                                    {user.role === 'ADMIN' ? <ShieldOff className="h-4 w-4 text-gray-400" /> : <Shield className="h-4 w-4 text-purple-600" />}
                                                </Button>

                                                {/* Approve Button (Only for Pending) */}
                                                {activeTab === 'PENDING' && (
                                                    <Button
                                                        size="sm"
                                                        className="bg-green-600 hover:bg-green-700 text-white"
                                                        onClick={() => handleMembershipUpdate(user.id, 'ACTIVE')}
                                                    >
                                                        <Check className="h-4 w-4 mr-1" /> Approve
                                                    </Button>
                                                )}

                                                {/* Deactivate Button (Only for Approved) */}
                                                {activeTab === 'APPROVED' && user.id !== 1 && ( // Prevent deleting main admin if id 1
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                                        onClick={() => handleMembershipUpdate(user.id, 'INACTIVE')}
                                                        title="Deactivate"
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                )}

                                                {/* Delete Button (For Incomplete/Pending) */}
                                                {(activeTab === 'INCOMPLETE' || activeTab === 'PENDING') && (
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                                        onClick={() => handleDeleteUser(user.id)}
                                                        title="Delete User"
                                                    >
                                                        <X className="h-4 w-4" />
                                                    </Button>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
