# NAKU Easy Cleaning Solution Services

A modern, premium website for NAKU Easy Cleaning Solution Services - a professional cleaning company providing workers, equipment, and machines to businesses.

## 🚀 Features

### Frontend
- **Next.js 16** with App Router and TypeScript
- **Tailwind CSS** for responsive, modern styling
- **Framer Motion** for smooth, premium animations
- **Lucide React** for beautiful icons
- Fully responsive design (mobile-first)
- SEO optimized with metadata
- Premium UI components with hover effects

### Backend
- **MongoDB** database with Mongoose ODM
- **JWT Authentication** for secure user sessions
- **bcryptjs** for password hashing
- RESTful API routes with Next.js API handlers
- Type-safe database models

### Pages
1. **Home** - Hero section with stats, services preview, and features
2. **Services** - Detailed service offerings (workers, equipment, machines)
3. **About** - Company story, mission, vision, and values
4. **Contact** - Contact form and information
5. **Login** - User authentication
6. **Signup** - User registration

### Security Features
- Password hashing with bcrypt (12 salt rounds)
- JWT token-based authentication
- Environment variables for sensitive data
- Input validation on forms
- Protected API routes

## 📦 Tech Stack

- **Framework**: Next.js 16.1.1
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS 4.x
- **Database**: MongoDB (via Mongoose 9.x)
- **Authentication**: JWT + bcryptjs
- **Animations**: Framer Motion 12.x
- **Icons**: Lucide React 0.562.x
- **Font**: Inter (Google Fonts)

## 🛠️ Installation

### Prerequisites
- Node.js 20+ and npm
- MongoDB installed locally or MongoDB Atlas account

### Steps

1. **Install dependencies**
   ```bash
   cd web
   npm install
   ```

2. **Set up environment variables**
   Create a `.env.local` file in the `web` directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/naku_cleaning
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. **Start MongoDB** (if using local)
   ```bash
   mongod
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Design System

### Colors
- **Primary**: Blue shades (Professional, trustworthy)
  - `primary-600`: #2563eb
  - `primary-700`: #1d4ed8
  - `primary-800`: #1e40af
  
- **Accent**: Amber shades (Energy, optimism)
  - `accent-500`: #f59e0b
  - `accent-600`: #d97706

### Animations
- `float`: Gentle floating animation (3s loop)
- `slide-up`: Slide up with fade (0.5s)
- `fade-in`: Fade in (0.6s)
- `scale-in`: Scale in with fade (0.4s)

### Components
- **Button**: 3 variants (primary, secondary, outline), 3 sizes
- **Card**: With hover effects and shadow transitions
- **Navbar**: Fixed, responsive with mobile menu
- **Footer**: Multi-column with social links
- **AnimationWrappers**: FadeIn and ScaleIn components

## 📁 Project Structure

```
web/
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   └── auth/
│   │   │       ├── login/
│   │   │       │   └── route.ts
│   │   │       └── signup/
│   │   │           └── route.ts
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── animations/
│   │   │   └── AnimationWrappers.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   ├── Layout.tsx
│   │   │   └── Navbar.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       └── Card.tsx
│   ├── lib/
│   │   ├── mongodb.ts
│   │   └── utils.ts
│   └── models/
│       └── User.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🔐 API Endpoints

### Authentication

#### POST /api/auth/signup
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@company.com",
  "password": "password123",
  "company": "Company Inc.",
  "phone": "+1 (555) 123-4567"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@company.com",
    "company": "Company Inc."
  }
}
```

#### POST /api/auth/login
Authenticate user.

**Request Body:**
```json
{
  "email": "john@company.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "jwt-token-here",
  "user": {
    "id": "user-id",
    "name": "John Doe",
    "email": "john@company.com",
    "company": "Company Inc.",
    "role": "user"
  }
}
```

## 🚢 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Variables for Production
Make sure to set these in your production environment:
- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: Strong secret key for JWT signing
- `NEXT_PUBLIC_APP_URL`: Your production URL

### Recommended Platforms
- **Vercel** (Recommended for Next.js)
- **Netlify**
- **Railway** (supports MongoDB)
- **DigitalOcean App Platform**

## 📝 Database Schema

### User Model
```typescript
{
  name: String (required),
  email: String (required, unique, lowercase),
  password: String (required, min: 6, hashed),
  company: String (optional),
  phone: String (optional),
  role: 'user' | 'admin' (default: 'user'),
  createdAt: Date,
  updatedAt: Date
}
```

## 🎯 Future Enhancements

- [ ] Add booking/quote request system
- [ ] Admin dashboard for managing services
- [ ] Client testimonials section
- [ ] Blog/resources section
- [ ] Service pricing calculator
- [ ] Real-time chat support
- [ ] Email notifications
- [ ] Payment integration
- [ ] Service tracking dashboard
- [ ] Mobile app (React Native)

## 📄 License

This project is proprietary and confidential.

## 👨‍💻 Developer

Built with ❤️ for NAKU Easy Cleaning Solution Services

---

For questions or support, contact: info@nakucleaning.com
