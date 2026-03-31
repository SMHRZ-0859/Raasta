# Raasta - Karachi Smart Bus Finder

A modern, responsive web application for Karachi commuters to find the best bus routes, track real-time bus locations, and navigate the city efficiently.

## 🚀 Features

### User Features
- **Real-time Bus Tracking**: Track buses live on the interactive map
- **Smart Route Planning**: Get the best route recommendations based on current traffic
- **Live Location Updates**: See your current location and nearby bus stops
- **User Authentication**: Secure signup/login system
- **Save Favorite Routes**: Quick access to frequently used routes

### Admin Features
- **Dashboard Overview**: Comprehensive analytics and statistics
- **Bus Management**: Add, edit, and delete buses
- **Route Management**: Create and manage bus routes
- **Stop Management**: Add and manage bus stops
- **User Management**: View and manage registered users

## 🛠 Tech Stack

### Frontend
- **Next.js 14** with App Router
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Hook Form** for form management
- **React Icons** for icons

### Backend & Database
- **Supabase** (PostgreSQL + Auth + Realtime APIs)
- **Row-Level Security (RLS)** for data protection

### Maps & Geolocation
- **Leaflet** + **React-Leaflet** for interactive maps
- **OpenStreetMap** tiles
- **Browser Geolocation API** for live location

## 📁 Project Structure

```
raasta/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage
│   ├── login/page.tsx          # Login page
│   ├── signup/page.tsx         # Signup page
│   ├── map/page.tsx            # Interactive map
│   └── dashboard/              # Admin dashboard
│       ├── layout.tsx          # Dashboard layout
│       ├── page.tsx            # Overview
│       └── buses/page.tsx       # Bus management
├── components/
│   ├── hero-section.tsx        # Homepage hero
│   ├── features-section.tsx    # Features section
│   ├── footer.tsx              # Footer component
│   └── map.tsx                 # Interactive map component
├── lib/
│   ├── supabase.ts             # Supabase client
│   ├── auth.ts                 # Authentication helpers
│   └── routesUtils.ts          # Route planning utilities
├── types/
│   └── index.ts                # TypeScript type definitions
└── public/                     # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd raasta
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase database**
   - Create a new Supabase project
   - Run the SQL migrations provided in the database setup
   - Enable authentication in Supabase settings

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄 Database Schema

### Tables
- **users**: User profiles and authentication
- **buses**: Bus fleet information
- **routes**: Bus routes with stops and timings
- **stops**: Bus stop locations and details
- **route_stops**: Junction table for routes and stops
- **saved_trips**: User's saved favorite trips
- **trip_reports**: User-reported trip information

### Key Features
- **Row-Level Security (RLS)**: Users can only access their own data
- **Admin Role Management**: Role-based access control
- **Real-time Updates**: Supabase realtime subscriptions

## 🎨 UI/UX Design

### Design Principles
- **Mobile-First**: Responsive design for all devices
- **Accessibility**: WCAG 2.1 compliant
- **Performance**: Optimized for fast loading
- **User Experience**: Intuitive navigation and interactions

### Color Scheme
- **Primary**: Blue (#3b82f6)
- **Secondary**: Gray (#64748b)
- **Success**: Green (#10b981)
- **Warning**: Yellow (#f59e0b)
- **Error**: Red (#ef4444)

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality
- **TypeScript**: Type safety throughout the application
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting (configured)
- **Husky**: Git hooks for pre-commit checks

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

## 📱 Features in Detail

### Map Interface
- **Interactive Leaflet Map**: Full-screen map with zoom and pan
- **Live Location**: Auto-detects user's current location
- **Bus Stop Markers**: Clickable markers with detailed information
- **Route Visualization**: Color-coded route paths
- **Real-time Updates**: Live bus positions (when available)

### Route Planning
- **Smart Algorithm**: Finds optimal routes based on distance and time
- **Multiple Options**: Shows alternative routes with transfers
- **Real-time ETA**: Estimated arrival times based on current traffic
- **Step-by-Step Directions**: Clear navigation instructions

### Admin Dashboard
- **Analytics Dashboard**: Key metrics and insights
- **CRUD Operations**: Full management capabilities
- **Bulk Operations**: Import/export functionality
- **Search & Filter**: Advanced filtering options
- **Responsive Design**: Works on all devices

## 🔐 Security

### Authentication
- **Supabase Auth**: Secure authentication system
- **Email Verification**: Required for account activation
- **Password Reset**: Secure password recovery
- **Session Management**: Automatic token refresh

### Data Protection
- **Row-Level Security**: Users can only access their data
- **API Rate Limiting**: Prevents abuse
- **Input Validation**: Server-side validation
- **SQL Injection Prevention**: Parameterized queries

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Supabase** for the amazing backend platform
- **Leaflet** for the interactive mapping library
- **Next.js** for the React framework
- **Tailwind CSS** for the utility-first CSS framework

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Email: support@raasta.com
- Visit our documentation: docs.raasta.com

---

Made with ❤️ for Karachi commuters
