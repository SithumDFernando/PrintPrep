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
    Upload,
    FileText,
    Image as ImageIcon,
    File,
    MoreVertical,
    Download,
    Trash2,
    Eye,
    Grid,
    List
} from 'lucide-react';

export default function AssetsPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const assets = [
        { id: 1, name: 'Logo Design.pdf', type: 'PDF', size: '1.2 MB', date: 'Nov 10, 2025', icon: FileText, color: 'red' },
        { id: 2, name: 'Product Photo.jpg', type: 'Image', size: '3.5 MB', date: 'Nov 09, 2025', icon: ImageIcon, color: 'blue' },
        { id: 3, name: 'Event Flyer.pdf', type: 'PDF', size: '2.1 MB', date: 'Nov 08, 2025', icon: FileText, color: 'red' },
        { id: 4, name: 'Background Pattern.png', type: 'Image', size: '1.8 MB', date: 'Nov 07, 2025', icon: ImageIcon, color: 'blue' },
        { id: 5, name: 'Menu Template.pdf', type: 'PDF', size: '4.2 MB', date: 'Nov 06, 2025', icon: FileText, color: 'red' },
        { id: 6, name: 'Brand Colors.pdf', type: 'PDF', size: '890 KB', date: 'Nov 05, 2025', icon: FileText, color: 'red' },
        { id: 7, name: 'Header Image.jpg', type: 'Image', size: '2.7 MB', date: 'Nov 04, 2025', icon: ImageIcon, color: 'blue' },
        { id: 8, name: 'Invoice Template.pdf', type: 'PDF', size: '1.5 MB', date: 'Nov 03, 2025', icon: FileText, color: 'red' },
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

                            <Link href="/dashboard/recent" className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                                <Clock className="w-5 h-5" />
                                <span>Recent Projects</span>
                            </Link>

                            <Link href="/dashboard/assets" className="flex items-center gap-3 px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium">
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
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-2">My Assets</h1>
                                <p className="text-gray-600">Manage your uploaded files and resources</p>
                            </div>
                            <button className="btn-primary flex items-center gap-2">
                                <Upload className="w-5 h-5" />
                                Upload File
                            </button>
                        </div>

                        {/* Toolbar */}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                    <option>All Types</option>
                                    <option>PDFs</option>
                                    <option>Images</option>
                                    <option>Documents</option>
                                </select>

                                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                                    <option>Sort by Date</option>
                                    <option>Sort by Name</option>
                                    <option>Sort by Size</option>
                                </select>
                            </div>

                            <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded transition-colors ${
                                        viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                                    }`}
                                >
                                    <Grid className="w-5 h-5 text-gray-700" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded transition-colors ${
                                        viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                                    }`}
                                >
                                    <List className="w-5 h-5 text-gray-700" />
                                </button>
                            </div>
                        </div>

                        {/* Storage Info */}
                        <div className="card mb-6">
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-sm font-medium text-gray-700">Storage Used</span>
                                <span className="text-sm font-semibold text-gray-900">24.8 GB / 100 GB</span>
                            </div>
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-primary-600 to-pink-600" style={{ width: '24.8%' }}></div>
                            </div>
                        </div>

                        {/* Assets Grid/List */}
                        {viewMode === 'grid' ? (
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {assets.map((asset) => (
                                    <div key={asset.id} className="card group cursor-pointer">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className={`w-12 h-12 bg-${asset.color}-100 rounded-lg flex items-center justify-center`}>
                                                <asset.icon className={`w-6 h-6 text-${asset.color}-600`} />
                                            </div>
                                            <button className="p-1 hover:bg-gray-100 rounded transition-colors opacity-0 group-hover:opacity-100">
                                                <MoreVertical className="w-5 h-5 text-gray-600" />
                                            </button>
                                        </div>

                                        <h3 className="font-semibold text-gray-900 mb-1 truncate">
                                            {asset.name}
                                        </h3>

                                        <div className="flex items-center justify-between text-sm text-gray-600">
                                            <span>{asset.size}</span>
                                            <span>{asset.type}</span>
                                        </div>

                                        <p className="text-xs text-gray-500 mt-2">{asset.date}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-2">
                                {assets.map((asset) => (
                                    <div key={asset.id} className="card group cursor-pointer hover:shadow-md transition-all">
                                        <div className="flex items-center gap-4">
                                            <div className={`w-12 h-12 bg-${asset.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                                                <asset.icon className={`w-6 h-6 text-${asset.color}-600`} />
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-semibold text-gray-900 mb-1 truncate">
                                                    {asset.name}
                                                </h3>
                                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                                    <span>{asset.type}</span>
                                                    <span>•</span>
                                                    <span>{asset.size}</span>
                                                    <span>•</span>
                                                    <span>{asset.date}</span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                                    <Eye className="w-5 h-5 text-gray-600" />
                                                </button>
                                                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                                    <Download className="w-5 h-5 text-gray-600" />
                                                </button>
                                                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors group/delete">
                                                    <Trash2 className="w-5 h-5 text-gray-600 group-hover/delete:text-red-600" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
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