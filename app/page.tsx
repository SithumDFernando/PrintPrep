import Link from 'next/link';
import { FileText, Layout, BookOpen, CheckCircle, Zap, Shield, ArrowRight } from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="min-h-screen">
            {/* Navigation */}
            <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-pink-600 rounded-lg"></div>
                            <span className="text-xl font-bold text-gray-900">PrintPrep</span>
                        </div>

                        <div className="hidden md:flex items-center space-x-8">
                            <a href="#features" className="text-gray-700 hover:text-primary-600 transition-colors">Features</a>
                            <a href="#pricing" className="text-gray-700 hover:text-primary-600 transition-colors">Pricing</a>
                            <a href="#about" className="text-gray-700 hover:text-primary-600 transition-colors">About</a>
                            <Link href="/signin" className="text-gray-700 hover:text-primary-600 transition-colors">
                                Sign In
                            </Link>
                            <Link href="/dashboard" className="btn-primary">
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-gray-50 via-white to-primary-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-4xl mx-auto animate-fade-in">
                        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                            Professional PDF Tools for
                            <span className="text-gradient"> Print Preparation</span>
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            Transform, organize, and prepare your PDFs for printing with our suite of powerful,
                            easy-to-use tools. Perfect for businesses, creators, and print shops.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/dashboard" className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center">
                                Start Free Trial
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                            <a href="#features" className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center">
                                See Features
                            </a>
                        </div>

                        <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-500" />
                                <span>No credit card required</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-500" />
                                <span>Free 14-day trial</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Everything You Need for Print Prep
                        </h2>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                            Three powerful tools designed to streamline your PDF printing workflow
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Tool 1: Simple PDF Toolkit */}
                        <div className="card hover:scale-105 transition-transform duration-300">
                            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                                <FileText className="w-8 h-8 text-primary-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Simple PDF Toolkit</h3>
                            <p className="text-gray-600 mb-4">
                                Essential PDF utilities for everyday tasks - split, merge, organize, and rotate pages with ease.
                            </p>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>Split and extract pages</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>Merge multiple PDFs</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>Reorder and rotate pages</span>
                                </li>
                            </ul>
                        </div>

                        {/* Tool 2: Card Layout */}
                        <div className="card hover:scale-105 transition-transform duration-300">
                            <div className="w-14 h-14 bg-pink-100 rounded-xl flex items-center justify-center mb-6">
                                <Layout className="w-8 h-8 text-pink-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Card Layout / Imposition</h3>
                            <p className="text-gray-600 mb-4">
                                Perfect for printing tickets, vouchers, business cards, and labels with sequential numbering.
                            </p>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>Custom grid layouts (2×2, 3×3)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>Sequential numbering</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>Automatic bleeds & margins</span>
                                </li>
                            </ul>
                        </div>

                        {/* Tool 3: Booklet Imposition */}
                        <div className="card hover:scale-105 transition-transform duration-300">
                            <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                                <BookOpen className="w-8 h-8 text-purple-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">Booklet Imposition</h3>
                            <p className="text-gray-600 mb-4">
                                Transform any PDF into a print-ready booklet layout with automatic page reordering.
                            </p>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>Automatic booklet sequencing</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>2-up imposition support</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                    <span>Duplex optimization</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 px-4 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Why Choose PrintPrep?
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Zap className="w-8 h-8 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Lightning Fast</h3>
                            <p className="text-gray-600">
                                Process PDFs in seconds with our optimized workflow. No more waiting around.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-8 h-8 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Secure & Private</h3>
                            <p className="text-gray-600">
                                Your files are encrypted and never stored on our servers. Complete privacy guaranteed.
                            </p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Easy to Use</h3>
                            <p className="text-gray-600">
                                Intuitive interface designed for everyone. No technical knowledge required.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pricing Section */}
            <section id="pricing" className="py-20 px-4 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Simple, Transparent Pricing
                        </h2>
                        <p className="text-xl text-gray-600">
                            Choose the plan that works best for you
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {/* Free Plan */}
                        <div className="card">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Free</h3>
                            <p className="text-gray-600 mb-4">For occasional use</p>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-gray-900">$0</span>
                                <span className="text-gray-600">/month</span>
                            </div>
                            <ul className="space-y-3 mb-6">
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">5 projects per month</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">Basic features</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">Email support</span>
                                </li>
                            </ul>
                            <button className="w-full btn-secondary">Get Started</button>
                        </div>

                        {/* Pro Plan */}
                        <div className="card border-2 border-primary-500 relative">
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                Most Popular
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Pro</h3>
                            <p className="text-gray-600 mb-4">For professionals</p>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-gray-900">$19</span>
                                <span className="text-gray-600">/month</span>
                            </div>
                            <ul className="space-y-3 mb-6">
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">Unlimited projects</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">All features</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">Priority support</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">Batch processing</span>
                                </li>
                            </ul>
                            <button className="w-full btn-primary">Start Free Trial</button>
                        </div>

                        {/* Business Plan */}
                        <div className="card">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Business</h3>
                            <p className="text-gray-600 mb-4">For teams</p>
                            <div className="mb-6">
                                <span className="text-4xl font-bold text-gray-900">$49</span>
                                <span className="text-gray-600">/month</span>
                            </div>
                            <ul className="space-y-3 mb-6">
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">Everything in Pro</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">5 team members</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">API access</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                                    <span className="text-gray-700">24/7 support</span>
                                </li>
                            </ul>
                            <button className="w-full btn-secondary">Contact Sales</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-gradient-to-br from-primary-600 to-pink-600">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <h2 className="text-4xl font-bold mb-4">
                        Ready to Transform Your Print Workflow?
                    </h2>
                    <p className="text-xl mb-8 text-primary-50">
                        Join thousands of businesses already using PrintPrep
                    </p>
                    <Link href="/dashboard" className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors">
                        Start Your Free Trial
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-300 py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div>
                            <div className="flex items-center space-x-2 mb-4">
                                <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-pink-600 rounded-lg"></div>
                                <span className="text-xl font-bold text-white">PrintPrep</span>
                            </div>
                            <p className="text-gray-400">
                                Professional PDF print preparation tools for modern businesses.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">Product</h4>
                            <ul className="space-y-2">
                                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">Company</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white font-semibold mb-4">Legal</h4>
                            <ul className="space-y-2">
                                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
                                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
                        <p>&copy; 2025 PrintPrep. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}