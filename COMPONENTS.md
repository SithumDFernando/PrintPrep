PrintPrep Component Reference
Quick reference for reusable patterns and components in the PrintPrep application.

🎨 Button Styles
Primary Button
Used for main actions (CTAs, submit forms, etc.)

tsx
<button className="btn-primary">
Start Free Trial
</button>
Secondary Button
Used for secondary actions

tsx
<button className="btn-secondary">
Learn More
</button>
Ghost Button
Used for tertiary actions in navigation

tsx
<button className="btn-ghost">
Cancel
</button>
📦 Card Components
Basic Card
Standard card for content containers

tsx
<div className="card">
  <h3 className="text-xl font-bold text-gray-900 mb-2">Title</h3>
  <p className="text-gray-600">Content goes here</p>
</div>
Tool Card
Special card for dashboard tool selection (with hover effect)

tsx
<div className="tool-card">
  <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6">
    <FileText className="w-9 h-9 text-primary-600" />
  </div>
  <h3 className="text-2xl font-bold text-gray-900 mb-3">Tool Name</h3>
  <p className="text-gray-600 mb-6">Description</p>
  <button className="w-full btn-primary">Start New Project</button>
</div>
🎯 Icon Patterns
Tool Icons with Background
tsx
<div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
  <FileText className="w-8 h-8 text-primary-600" />
</div>
Color variants:

bg-primary-100 + text-primary-600 (Red)
bg-pink-100 + text-pink-600 (Pink)
bg-purple-100 + text-purple-600 (Purple)
bg-green-100 + text-green-600 (Green)
bg-blue-100 + text-blue-600 (Blue)
User Avatar
tsx
<div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
  <span className="text-primary-700 font-semibold">JD</span>
</div>
🧭 Navigation Components
Sidebar Navigation Item (Active)
tsx
<Link 
  href="/dashboard" 
  className="flex items-center gap-3 px-4 py-3 bg-primary-50 text-primary-700 rounded-lg font-medium"
>
  <Home className="w-5 h-5" />
  <span>Dashboard</span>
</Link>
Sidebar Navigation Item (Inactive)
tsx
<Link 
  href="/dashboard/recent" 
  className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
>
  <Clock className="w-5 h-5" />
  <span>Recent Projects</span>
</Link>
📝 Form Elements
Input Field
tsx
<div>
  <label className="block text-sm font-medium text-gray-700 mb-2">
    Email Address
  </label>
  <input
    type="email"
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
    placeholder="you@example.com"
  />
</div>
Input with Icon
tsx
<div className="relative">
  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
  <input
    type="email"
    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
    placeholder="you@example.com"
  />
</div>
Select Dropdown
tsx
<select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
  <option>All Types</option>
  <option>PDFs</option>
  <option>Images</option>
</select>
Checkbox
tsx
<label className="flex items-center">
  <input 
    type="checkbox" 
    className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500" 
  />
  <span className="ml-2 text-sm text-gray-700">Remember me</span>
</label>
🏷️ Badge Components
Status Badge
tsx
<span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
  Pro Plan
</span>
Feature Tag
tsx
<span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium">
  Split
</span>
📊 Stats Card
tsx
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
🎭 Mobile Sidebar Pattern
Sidebar Component
tsx
<aside className={`
  fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 
  transform transition-transform duration-300 ease-in-out lg:translate-x-0
  ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
`}>
  {/* Sidebar content */}
</aside>
Mobile Overlay
tsx
{sidebarOpen && (
  <div 
    className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
    onClick={() => setSidebarOpen(false)}
  />
)}
🔘 Action Button Groups
Icon Buttons (Hover Actions)
tsx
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
</div>
🎨 Gradient Elements
Logo Box
tsx
<div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-pink-600 rounded-lg"></div>
Gradient Text
tsx
<span className="text-gradient">Your Text Here</span>
Progress Bar
tsx
<div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
  <div 
    className="h-full bg-gradient-to-r from-primary-600 to-pink-600" 
    style={{ width: '24.8%' }}
  ></div>
</div>
📐 Layout Patterns
Two-Column Grid
tsx
<div className="grid md:grid-cols-2 gap-6">
  {/* Items */}
</div>
Three-Column Grid
tsx
<div className="grid md:grid-cols-3 gap-6">
  {/* Items */}
</div>
Four-Column Grid
tsx
<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Items */}
</div>
🎬 Animation Classes
Fade In
tsx
<div className="animate-fade-in">
  {/* Content */}
</div>
Slide Up
tsx
<div className="animate-slide-up">
  {/* Content */}
</div>
Float (Continuous)
tsx
<div className="animate-float">
  {/* Content */}
</div>
💡 Tips
Consistency: Always use the predefined button classes instead of custom styling
Icons: Use Lucide React icons throughout for consistency
Spacing: Use Tailwind's spacing scale (4, 6, 8, 12, 16, etc.)
Colors: Stick to the primary (red), pink, purple, green, and blue palette
Hover States: Always include transition classes for smooth interactions
Mobile First: Build mobile layouts first, then add md: and lg: breakpoints
This guide will help maintain consistency across all new components and pages you build!

