'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
    FileText,
    Layout,
    BookOpen,
    Home,
    User,
    FolderOpen,
    Clock,
    LogOut,
    Menu,
    X,
    Plus,
    ArrowRight
} from 'lucide-react';

export default function DashboardPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Top Navigation Bar */}
            <nav className="bg-white border-b border-gray-200 sticky top-0 z-40">
                <div className="px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        {/* Left: Logo & Menu Toggle */}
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

                        {/* Right: User Profile */}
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
                            <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium">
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

                            <Link href="/dashboard/profile" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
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
                    {/* Welcome Section */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Welcome back, John! 👋
                        </h1>
                        <p className="text-gray-600">
                            Choose a tool to get started with your print preparation
                        </p>
                    </div>

                    {/* Tools Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                        {/* Tool 1: Simple PDF Toolkit */}
                        <div className="tool-card">
                            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <FileText className="w-9 h-9 text-primary-600" />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                Simple PDF Toolkit
                            </h3>

                            <p className="text-gray-600 mb-6">
                                Split, merge, organize, and rotate your PDF pages with essential utilities.
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                  Split
                </span>
                                <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                  Merge
                </span>
                                <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
                  Organize
                </span>
                            </div>

                            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                                <Plus className="w-5 h-5" />
                                Start New Project
                            </button>
                        </div>

                        {/* Tool 2: Card Layout / Imposition */}
                        <div className="tool-card">
                            <div className="w-16 h-16 bg-pink-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Layout className="w-9 h-9 text-pink-600" />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                Card Layout
                            </h3>

                            <p className="text-gray-600 mb-6">
                                Create perfect layouts for tickets, vouchers, business cards with sequential numbering.
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-sm font-medium">
                  Grid Layout
                </span>
                                <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-sm font-medium">
                  Numbering
                </span>
                                <span className="px-3 py-1 bg-pink-50 text-pink-700 rounded-full text-sm font-medium">
                  Bleeds
                </span>
                            </div>

                            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition-colors">
                                <Plus className="w-5 h-5" />
                                Start New Project
                            </button>
                        </div>

                        {/* Tool 3: Booklet Imposition */}
                        <div className="tool-card">
                            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <BookOpen className="w-9 h-9 text-purple-600" />
                            </div>

                            <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                Booklet Imposition
                            </h3>

                            <p className="text-gray-600 mb-6">
                                Transform any PDF into a print-ready booklet with automatic page sequencing.
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
                  2-Up Layout
                </span>
                                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
                  Auto Sequence
                </span>
                                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full text-sm font-medium">
                  Duplex
                </span>
                            </div>

                            <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors">
                                <Plus className="w-5 h-5" />
                                Start New Project
                            </button>
                        </div>
                    </div>

                    {/* Recent Projects Section */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Recent Projects</h2>
                            <Link href="/dashboard/recent" className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors">
                                View All
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {/* Sample Recent Project Cards */}
                            <div className="card group cursor-pointer">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                                        <FileText className="w-6 h-6 text-primary-600" />
                                    </div>
                                    <span className="text-xs text-gray-500">2 hours ago</span>
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                                    Event Tickets Layout
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Simple PDF Toolkit
                                </p>
                            </div>

                            <div className="card group cursor-pointer">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                                        <Layout className="w-6 h-6 text-pink-600" />
                                    </div>
                                    <span className="text-xs text-gray-500">1 day ago</span>
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-pink-600 transition-colors">
                                    Business Cards 3x3
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Card Layout
                                </p>
                            </div>

                            <div className="card group cursor-pointer">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <BookOpen className="w-6 h-6 text-purple-600" />
                                    </div>
                                    <span className="text-xs text-gray-500">3 days ago</span>
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                                    Product Catalog
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Booklet Imposition
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="card">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Total Projects</p>
                                    <p className="text-3xl font-bold text-gray-900">24</p>
                                </div>
                                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                                    <FolderOpen className="w-6 h-6 text-primary-600" />
                                </div>
                            </div>
                        </div>

                        <div className="card">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">This Month</p>
                                    <p className="text-3xl font-bold text-gray-900">8</p>
                                </div>
                                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                    <Clock className="w-6 h-6 text-green-600" />
                                </div>
                            </div>
                        </div>

                        <div className="card">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Plan</p>
                                    <p className="text-3xl font-bold text-gray-900">Pro</p>
                                </div>
                                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <User className="w-6 h-6 text-purple-600" />
                                </div>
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