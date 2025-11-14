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
    Search,
    MoreVertical,
    Download,
    Trash2,
    Edit
} from 'lucide-react';

export default function RecentProjectsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const projects = [
        { id: 1, name: 'Event Tickets Layout', tool: 'Simple PDF Toolkit', icon: FileText, color: 'primary', time: '2 hours ago', size: '2.4 MB' },
        { id: 2, name: 'Business Cards 3x3', tool: 'Card Layout', icon: Layout, color: 'pink', time: '1 day ago', size: '1.8 MB' },
        { id: 3, name: 'Product Catalog', tool: 'Booklet Imposition', icon: BookOpen, color: 'purple', time: '3 days ago', size: '5.2 MB' },
        { id: 4, name: 'Wedding Invitations', tool: 'Card Layout', icon: Layout, color: 'pink', time: '5 days ago', size: '3.1 MB' },
        { id: 5, name: 'Conference Brochure', tool: 'Booklet Imposition', icon: BookOpen, color: 'purple', time: '1 week ago', size: '4.7 MB' },
        { id: 6, name: 'Gift Vouchers Pack', tool: 'Card Layout', icon: Layout, color: 'pink', time: '1 week ago', size: '2.2 MB' },
        { id: 7, name: 'Annual Report 2024', tool: 'Simple PDF Toolkit', icon: FileText, color: 'primary', time: '2 weeks ago', size: '8.3 MB' },
        { id: 8, name: 'Menu Cards', tool: 'Card Layout', icon: Layout, color: 'pink', time: '2 weeks ago', size: '1.5 MB' },
    ];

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

                            <Link href="/dashboard/recent" className="flex items-center gap-3 px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium">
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
                    <div className="max-w-6xl mx-auto">
                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">Recent Projects</h1>
                            <p className="text-gray-600">View and manage all your recent work</p>
                        </div>

                        {/* Search Bar */}
                        <div className="mb-6">
                            <div className="relative max-w-md">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search projects..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                                />
                            </div>
                        </div>

                        {/* Projects Grid */}
                        <div className="grid gap-4">
                            {projects.map((project) => (
                                <div key={project.id} className="card group cursor-pointer hover:shadow-lg transition-all">
                                    <div className="flex items-center gap-4">
                                        {/* Icon */}
                                        <div className={`w-14 h-14 bg-${project.color}-100 rounded-xl flex items-center justify-center flex-shrink-0`}>
                                            <project.icon className={`w-7 h-7 text-${project.color}-600`} />
                                        </div>

                                        {/* Project Info */}
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-gray-900 mb-1 truncate group-hover:text-primary-600 transition-colors">
                                                {project.name}
                                            </h3>
                                            <div className="flex items-center gap-4 text-sm text-gray-600">
                                                <span>{project.tool}</span>
                                                <span>•</span>
                                                <span>{project.time}</span>
                                                <span>•</span>
                                                <span>{project.size}</span>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2">
                                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                                <Download className="w-5 h-5 text-gray-600" />
                                            </button>
                                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                                <Edit className="w-5 h-5 text-gray-600" />
                                            </button>
                                            <button className="p-2 hover:bg-red-50 rounded-lg transition-colors group/delete">
                                                <Trash2 className="w-5 h-5 text-gray-600 group-hover/delete:text-red-600" />
                                            </button>
                                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                                <MoreVertical className="w-5 h-5 text-gray-600" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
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