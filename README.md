This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

- - - -

PrintPrep - PDF Print Preparation SaaS
A modern SaaS platform for professional PDF print preparation tools.

🚀 Features
Three Core Tools:
Simple PDF Toolkit - Split, merge, organize, and rotate PDF pages
Card Layout / Imposition - Design layouts for tickets, vouchers, business cards with sequential numbering
Booklet Imposition - Transform PDFs into print-ready booklet layouts
User Experience:
Beautiful, modern landing page with pricing tiers
Full-featured user dashboard
Recent projects management
Asset library with storage tracking
User profile and settings
Responsive design for all devices
📋 Prerequisites
Node.js 18+ installed
npm or yarn package manager
🛠️ Setup Instructions
1. Create Next.js Project
   bash
   npx create-next-app@latest printprep --typescript --tailwind --app
   cd printprep
   When prompted, choose:

✅ TypeScript
✅ ESLint
✅ Tailwind CSS
✅ App Router
✅ Import alias (@/*)
2. Install Dependencies
   bash
   npm install lucide-react clsx
3. Project Structure
   Create the following folder structure:

printprep/
├── app/
│   ├── dashboard/
│   │   ├── assets/
│   │   │   └── page.tsx
│   │   ├── profile/
│   │   │   └── page.tsx
│   │   ├── recent/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── signin/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── package.json
├── tailwind.config.ts
└── tsconfig.json
4. Copy Files
   Copy the provided files into their respective locations:

package.json - Root directory
tailwind.config.ts - Root directory
tsconfig.json - Root directory
app/globals.css - App directory
app/layout.tsx - App directory
app/page.tsx - Landing page
app/signin/page.tsx - Sign in page
app/dashboard/page.tsx - Dashboard home
app/dashboard/recent/page.tsx - Recent projects
app/dashboard/assets/page.tsx - Asset library
app/dashboard/profile/page.tsx - User profile
5. Run Development Server
   bash
   npm run dev
   Visit http://localhost:3000 to see your application!

📱 Pages Overview
Public Pages
/ - Landing page with features, pricing, and CTAs
/signin - Sign in page with social login options
Dashboard Pages (Protected)
/dashboard - Main dashboard with tool selection
/dashboard/recent - Recent projects list
/dashboard/assets - File management and storage
/dashboard/profile - User settings and preferences
🎨 Design System
Colors
Primary: Red (
#ef4444) - Main brand color
Secondary: Blue-gray - Supporting elements
Accent: Pink - Secondary actions
Components
Custom button styles (.btn-primary, .btn-secondary, .btn-ghost)
Card components for consistent layouts
Tool cards with hover effects
Responsive navigation with mobile sidebar
🔜 Next Steps
For Your Team:
Tool Integration: Connect the three separate tool applications to the dashboard buttons
Authentication: Implement real authentication (NextAuth.js, Clerk, or Supabase)
Backend: Set up API routes for file handling and storage
Database: Add user data persistence (PostgreSQL, MongoDB, etc.)
Payment: Integrate Stripe for subscription management
File Storage: Set up cloud storage (AWS S3, Cloudflare R2, etc.)
Recommended Libraries for Future Development:
bash
# Authentication
npm install next-auth
# or
npm install @clerk/nextjs

# Database ORM
npm install prisma @prisma/client

# Payment Processing
npm install stripe @stripe/stripe-js

# File Upload
npm install react-dropzone

# PDF Processing (for tools)
npm install pdf-lib pdfjs-dist
🎯 Tool Integration Points
When ready to integrate your tools, update these button onClick handlers:

In /app/dashboard/page.tsx:

typescript
// Simple PDF Toolkit button
onClick={() => router.push('/dashboard/tools/pdf-toolkit')}

// Card Layout button
onClick={() => router.push('/dashboard/tools/card-layout')}

// Booklet Imposition button
onClick={() => router.push('/dashboard/tools/booklet-imposition')}
📝 Notes
All navigation links are functional
Mobile-responsive with collapsible sidebar
Hover effects and transitions throughout
Ready for backend integration
Component-based architecture for easy maintenance
🤝 Contributing
This is your team's project! Feel free to:

Modify the color scheme in tailwind.config.ts
Add new pages and features
Customize the landing page copy
Update pricing tiers
📄 License
Private project for your team.

Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 💙

