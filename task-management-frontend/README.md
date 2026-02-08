# TaskFlow - Next.js Frontend

A modern, beautiful, and responsive task management web application built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Features

### Authentication
- ✅ User registration and login
- ✅ JWT-based authentication with automatic token refresh
- ✅ Secure token storage
- ✅ Protected routes
- ✅ Auto-redirect on authentication state changes

### Task Management
- ✅ Create, read, update, and delete tasks
- ✅ Toggle task status (pending → in-progress → completed)
- ✅ Real-time task statistics dashboard
- ✅ Search tasks by title
- ✅ Filter tasks by status
- ✅ Pagination for large task lists
- ✅ Beautiful, animated UI components

### Design & UX
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Modern, distinctive design with custom animations
- ✅ Smooth transitions using Framer Motion
- ✅ Toast notifications for user feedback
- ✅ Loading states and error handling
- ✅ Accessible UI components

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **HTTP Client:** Axios
- **State Management:** React Context API
- **Notifications:** React Hot Toast
- **Icons:** Lucide React
- **Date Formatting:** date-fns

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- Running backend API (see backend README)

## 🛠️ Installation

### 1. Clone and Install
```bash
# Install dependencies
npm install
```

### 2. Environment Setup
Create a `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 3. Start Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:3001`

## 📁 Project Structure

```
task-management-frontend/
├── app/
│   ├── dashboard/
│   │   └── page.tsx          # Main dashboard
│   ├── login/
│   │   └── page.tsx          # Login page
│   ├── register/
│   │   └── page.tsx          # Registration page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Landing page
├── components/
│   ├── ui/
│   │   ├── Button.tsx        # Reusable button
│   │   ├── Input.tsx         # Input component
│   │   ├── Textarea.tsx      # Textarea component
│   │   └── Modal.tsx         # Modal component
│   ├── FilterBar.tsx         # Status filter
│   ├── SearchBar.tsx         # Search input
│   ├── TaskCard.tsx          # Task display card
│   └── TaskForm.tsx          # Create/edit form
├── contexts/
│   └── AuthContext.tsx       # Authentication context
├── lib/
│   ├── api-client.ts         # Axios instance with interceptors
│   ├── auth-service.ts       # Auth API calls
│   └── task-service.ts       # Task API calls
├── types/
│   └── index.ts              # TypeScript interfaces
└── public/                   # Static assets
```

## 🎨 Design Features

### Color Scheme
- **Primary:** Coral Red (#ef5844)
- **Dark:** Charcoal shades
- **Backgrounds:** Gradient combinations
- **Status Colors:**
  - Pending: Gray
  - In Progress: Coral
  - Completed: Green

### Typography
- **Sans:** Geist Sans
- **Mono:** Geist Mono
- Clean, modern, highly readable

### Animations
- Page transitions with Framer Motion
- Card hover effects
- Smooth modal animations
- Loading states
- Button interactions

## 🔐 Authentication Flow

### Registration
1. User fills registration form
2. API call to `/auth/register`
3. Tokens stored in localStorage
4. User redirected to dashboard
5. Context updated with user data

### Login
1. User enters credentials
2. API call to `/auth/login`
3. Tokens stored in localStorage
4. User redirected to dashboard
5. Context updated with user data

### Token Refresh
1. API returns 401 (token expired)
2. Axios interceptor catches error
3. Refresh token sent to `/auth/refresh`
4. New tokens stored
5. Original request retried
6. If refresh fails, redirect to login

### Logout
1. API call to `/auth/logout`
2. Tokens cleared from localStorage
3. Context reset
4. User redirected to login

## 📊 Dashboard Features

### Statistics Cards
- Total tasks count
- Pending tasks
- In-progress tasks
- Completed tasks

### Task Management
- **Create:** Modal form with validation
- **Edit:** Pre-filled modal form
- **Delete:** Confirmation dialog
- **Toggle Status:** One-click status change

### Filtering & Search
- **Search:** Real-time search by task title
- **Filter:** Filter by status (All, Pending, In Progress, Completed)
- **Pagination:** Navigate through pages of tasks

### Responsive Design
- Mobile: Single column layout
- Tablet: 2-column grid
- Desktop: 3-column grid

## 🧪 API Integration

All API calls are made through service files:

### Auth Service (`lib/auth-service.ts`)
```typescript
authService.register(credentials)
authService.login(credentials)
authService.logout()
authService.getCurrentUser()
authService.isAuthenticated()
```

### Task Service (`lib/task-service.ts`)
```typescript
taskService.getTasks(filters)
taskService.getTaskById(id)
taskService.createTask(data)
taskService.updateTask(id, data)
taskService.deleteTask(id)
taskService.toggleTaskStatus(id)
```

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## 🌐 Pages

### Landing Page (`/`)
- Hero section with features
- Call-to-action buttons
- Feature highlights
- Responsive design

### Login Page (`/login`)
- Email/password form
- Link to registration
- Error handling
- Auto-redirect if authenticated

### Register Page (`/register`)
- Name, email, password form
- Link to login
- Validation
- Auto-redirect if authenticated

### Dashboard (`/dashboard`)
- Protected route (requires auth)
- Task statistics
- Create/edit/delete tasks
- Search and filter
- Pagination

## 🎯 Key Components

### TaskCard
Displays individual task with:
- Status indicator
- Title and description
- Created date
- Edit/delete actions
- Hover animations

### TaskForm
Handles task creation/editing:
- Title input (required)
- Description textarea (optional)
- Status selector
- Validation
- Loading states

### Modal
Reusable modal component:
- Backdrop blur
- Smooth animations
- ESC key support
- Click outside to close

### SearchBar
Search functionality:
- Real-time search
- Clear button
- Debounced input (optional)

### FilterBar
Status filtering:
- All tasks
- By status
- Active state styling

## 🔒 Security Features

- JWT tokens in localStorage
- Automatic token refresh
- Protected routes
- Request interceptors
- Error handling
- Input validation

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Mobile landscape */
md: 768px   /* Tablet */
lg: 1024px  /* Desktop */
xl: 1280px  /* Large desktop */
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: { ... },
  dark: { ... },
}
```

### Fonts
Edit `app/layout.tsx` to change fonts

### Animations
Modify Framer Motion variants in components

## 🐛 Troubleshooting

### Issue: Cannot connect to API
**Solution:** Ensure backend is running on port 3000 and `NEXT_PUBLIC_API_URL` is correct

### Issue: Token refresh not working
**Solution:** Check that refresh token is valid and backend `/auth/refresh` endpoint is working

### Issue: Routes not protected
**Solution:** Ensure `AuthProvider` wraps the app in `layout.tsx`

### Issue: Styles not applying
**Solution:** Run `npm install` and check Tailwind configuration

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables
Set `NEXT_PUBLIC_API_URL` to your production API URL

### Build Optimization
```bash
npm run build
```

## 📝 Best Practices

- ✅ TypeScript for type safety
- ✅ Component-based architecture
- ✅ Separation of concerns (UI, logic, services)
- ✅ Error boundaries
- ✅ Loading states
- ✅ User feedback (toasts)
- ✅ Responsive design
- ✅ Accessibility
- ✅ SEO-friendly

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Open pull request

## 📄 License

MIT

## 🙏 Acknowledgments

- Next.js team
- Tailwind CSS
- Framer Motion
- Lucide Icons

## 📞 Support

For issues and questions, please open an issue in the repository.
