# 🍎 Fruits Hub - Fresh Fruits Marketplace

A modern, full-stack web application built with Next.js 15/16 App Router, Express.js, and MongoDB. Fruits Hub is a marketplace for fresh fruits with authentication, CRUD operations, and a beautiful responsive design.

## 🚀 Features

### Public Pages
- **Landing Page** - Hero section, features, about, popular items, how it works, testimonials, and CTA
- **Items List** - Browse all available fruits with filtering and search
- **Item Details** - Detailed view of individual fruits with nutritional info and benefits

### Authentication
- Cookie-based authentication system
- Mock login with hardcoded credentials
- Protected routes using Next.js middleware
- Automatic redirects for authenticated/unauthenticated users

### Protected Features
- **Add Item** - Form to add new fruits to the marketplace (authenticated users only)
- Real-time form validation and preview
- Toast notifications for user feedback

### API Features
- RESTful Express.js API with MongoDB
- Full CRUD operations (Create, Read, Update, Delete)
- Data validation and error handling
- Automatic data seeding

## 🛠️ Tech Stack

- **Frontend**: Next.js 15/16 (App Router), React 18, JavaScript
- **Styling**: Tailwind CSS with custom components
- **Backend**: Next.js API Routes
- **Database**: MongoDB with native MongoDB driver (no seeding required)
- **Authentication**: Cookie-based with JWT
- **Notifications**: React Hot Toast
- **Images**: Next.js Image optimization

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v18 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fruits-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Access the Application**
   - Application: http://localhost:3000
   - API: http://localhost:3000/api

   **Note**: The application will connect to your existing MongoDB database with the "items" collection. No data seeding is required.

## 🗺️ Route Summary

### Public Routes
- `/` - Landing page with hero, features, and marketing content
- `/items` - Browse all fruits (publicly accessible)
- `/items/[id]` - Individual fruit details page
- `/login` - Authentication page

### Protected Routes
- `/add-item` - Add new fruit form (requires authentication)

### API Endpoints
- `GET /api/items` - Fetch all fruits
- `GET /api/items/:id` - Fetch single fruit by ID
- `POST /api/items` - Create new fruit (protected)
- `DELETE /api/items/:id` - Delete fruit (protected)
- `GET /api/health` - API health check

## 🔐 Authentication & Data Flow

### Authentication Flow
1. User visits `/login` page
2. Enters credentials (demo: admin@fruitshub.com / password123)
3. On successful login, auth cookie is set
4. User is redirected to `/items` page
5. Middleware protects routes by checking auth cookie
6. Logout removes the auth cookie

### Data Flow
1. **Frontend** (Next.js) makes API requests to Next.js API routes
2. **API Routes** (Next.js) handle requests and interact with your existing MongoDB database
3. **Database** (MongoDB) uses your existing "items" collection with native MongoDB driver
4. **Response** flows back through API routes to frontend
5. **UI Updates** with fresh data and user feedback

### Route Protection
- Middleware checks for `auth-token` cookie
- Protected routes redirect to `/login` if not authenticated
- Authenticated users are redirected away from login page

## 🎨 Design Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern UI** - Clean, professional design with Tailwind CSS
- **Interactive Elements** - Hover effects, transitions, and animations
- **Accessibility** - Semantic HTML and keyboard navigation
- **Performance** - Optimized images and efficient rendering

## 🧪 Demo Credentials

For testing the authentication system:

- **Email**: admin@fruitshub.com
- **Password**: password123

## 📁 Project Structure

```
fruits-hub/
├── app/                    # Next.js App Router pages & API routes
│   ├── api/               # Next.js API routes
│   │   ├── items/         # Items API endpoints
│   │   │   ├── route.js   # GET & POST /api/items
│   │   │   └── [id]/      # Dynamic item routes
│   │   │       └── route.js # GET & DELETE /api/items/[id]
│   │   └── health/        # Health check endpoint
│   │       └── route.js   # GET /api/health
│   ├── globals.css        # Global styles
│   ├── layout.jsx         # Root layout
│   ├── page.jsx           # Landing page
│   ├── not-found.jsx      # 404 page
│   ├── login/             # Login page
│   ├── items/             # Items pages
│   │   ├── page.jsx       # Items list
│   │   └── [id]/          # Dynamic item details
│   └── add-item/          # Add item page (protected)
├── components/            # Reusable React components
│   ├── Navbar.jsx         # Navigation component
│   └── Footer.jsx         # Footer component
├── lib/                   # Utility libraries
│   └── mongodb.js         # MongoDB connection
├── middleware.js          # Next.js middleware for route protection
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS configuration
└── package.json           # Dependencies and scripts
```

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Environment Variables for Production
Update `.env.local` with production values:
- Use a strong, unique `JWT_SECRET`
- Update `MONGODB_URI` to your production database
- Update `NEXT_PUBLIC_API_URL` to your production API URL

## 🔧 Available Scripts

- `npm run dev` - Start Next.js development server (includes API routes)
- `npm run build` - Build Next.js for production
- `npm start` - Start Next.js production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Images from Unsplash
- Icons and emojis for visual appeal
- Tailwind CSS for styling system
- Next.js team for the amazing framework

---

**Made with ❤️ for fruit lovers everywhere!** 🍎🍌🍓🥭🍇