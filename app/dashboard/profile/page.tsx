'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    Home,
    User,
    FolderOpen,
    Clock,
    LogOut,
    Menu,
    X,
    Camera,
    Mail,
    Phone,
    MapPin,
    CreditCard,
    Bell,
    Shield,
    Save
} from 'lucide-react';

export default function ProfilePage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Navigation Bar */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>

                            <Link href="/" className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-pink-600 rounded-lg"></div>
                                <span className="text-xl font-bold text-gray-900">PrintPrep</span>
                            </Link>
                        </div>

                        <div className="flex items-center gap-4">
                            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
                                    <span className="text-primary-700 font-semibold">JD</span>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="flex">
                {/* Sidebar */}
                <aside className={`
          fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 
          transform transition-transform duration-300 ease-in-out lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
                    <div className="flex flex-col h-full pt-20 lg:pt-5 pb-4">
                        <nav className="flex-1 px-4 space-y-2">
                            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                                <Home className="w-5 h-5" />
                                <span>Dashboard</span>
                            </Link>

                            <Link href="/dashboard/recent" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                                <Clock className="w-5 h-5" />
                                <span>Recent Projects</span>
                            </Link>

                            <Link href="/dashboard/assets" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                                <FolderOpen className="w-5 h-5" />
                                <span>My Assets</span>
                            </Link>

                            <Link href="/dashboard/profile" className="flex items-center gap-3 px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium">
                                <User className="w-5 h-5" />
                                <span>Profile</span>
                            </Link>
                        </nav>

                        <div className="px-4 pt-4 border-t border-gray-200">
                            <Link href="/" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                                <LogOut className="w-5 h-5" />
                                <span>Sign Out</span>
                            </Link>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 p-6 lg:p-8">
                    <div className="max-w-4xl mx-auto">
                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile Settings</h1>
                            <p className="text-gray-600">Manage your account settings and preferences</p>
                        </div>

                        {/* Profile Picture Section */}
                        <div className="card mb-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Picture</h2>
                            <div className="flex items-center gap-6">
                                <div className="relative">
                                    <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center">
                                        <span className="text-3xl text-primary-700 font-semibold">JD</span>
                                    </div>
                                    <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors">
                                        <Camera className="w-4 h-4" />
                                    </button>
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">John Doe</h3>
                                    <p className="text-sm text-gray-600 mb-3">Pro Plan Member</p>
                                    <button className="text-sm text-primary-600 hover:text-primary-700 font-semibold">
                                        Change Photo
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Personal Information */}
                        <div className="card mb-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h2>
                            <div className="space-y-4">
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            defaultValue="John"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            defaultValue="Doe"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <Mail className="inline w-4 h-4 mr-2" />
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        defaultValue="john.doe@example.com"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <Phone className="inline w-4 h-4 mr-2" />
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        defaultValue="+1 (555) 123-4567"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <MapPin className="inline w-4 h-4 mr-2" />
                                        Location
                                    </label>
                                    <input
                                        type="text"
                                        defaultValue="San Francisco, CA"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button className="btn-primary flex items-center gap-2">
                                    <Save className="w-4 h-4" />
                                    Save Changes
                                </button>
                            </div>
                        </div>

                        {/* Subscription */}
                        <div className="card mb-6">
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-1">Subscription</h2>
                                    <p className="text-sm text-gray-600">Manage your billing and subscription</p>
                                </div>
                                <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                  Pro Plan
                </span>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-4 mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-700">Current Plan</span>
                                    <span className="font-semibold text-gray-900">$19/month</span>
                                </div>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-700">Next Billing Date</span>
                                    <span className="font-semibold text-gray-900">Dec 15, 2025</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-700">Payment Method</span>
                                    <span className="font-semibold text-gray-900">•••• 4242</span>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button className="btn-secondary flex items-center gap-2">
                                    <CreditCard className="w-4 h-4" />
                                    Update Payment
                                </button>
                                <button className="btn-ghost text-primary-600">
                                    Change Plan
                                </button>
                            </div>
                        </div>

                        {/* Notifications */}
                        <div className="card mb-6">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Bell className="w-5 h-5" />
                                Notification Preferences
                            </h2>
                            <div className="space-y-4">
                                <label className="flex items-center justify-between cursor-pointer">
                                    <div>
                                        <p className="font-medium text-gray-900">Email Notifications</p>
                                        <p className="text-sm text-gray-600">Receive email updates about your projects</p>
                                    </div>
                                    <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500" />
                                </label>

                                <label className="flex items-center justify-between cursor-pointer">
                                    <div>
                                        <p className="font-medium text-gray-900">Project Completion</p>
                                        <p className="text-sm text-gray-600">Get notified when your projects are ready</p>
                                    </div>
                                    <input type="checkbox" defaultChecked className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500" />
                                </label>

                                <label className="flex items-center justify-between cursor-pointer">
                                    <div>
                                        <p className="font-medium text-gray-900">Marketing Emails</p>
                                        <p className="text-sm text-gray-600">Receive tips, updates, and special offers</p>
                                    </div>
                                    <input type="checkbox" className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500" />
                                </label>
                            </div>
                        </div>

                        {/* Security */}
                        <div className="card">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Shield className="w-5 h-5" />
                                Security
                            </h2>
                            <div className="space-y-4">
                                <button className="w-full text-left px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                                    <p className="font-medium text-gray-900 mb-1">Change Password</p>
                                    <p className="text-sm text-gray-600">Update your password regularly to keep your account secure</p>
                                </button>

                                <button className="w-full text-left px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                                    <p className="font-medium text-gray-900 mb-1">Two-Factor Authentication</p>
                                    <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                                </button>

                                <button className="w-full text-left px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                                    <p className="font-medium text-gray-900 mb-1">Active Sessions</p>
                                    <p className="text-sm text-gray-600">Manage devices where you're currently signed in</p>
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>

            {/* Mobile Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}