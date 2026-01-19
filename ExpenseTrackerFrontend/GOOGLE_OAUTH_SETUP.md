# Google OAuth Setup Instructions

## Frontend Setup

### 1. Get Google Client ID
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable **Google+ API**
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Choose **Web application**
6. Add authorized JavaScript origins:
   - `http://localhost:5173`
   - `http://localhost:3000` (if using different port)
7. Add authorized redirect URIs:
   - `http://localhost:5173/dashboard`
   - `http://localhost:5173/login`
8. Copy your **Client ID**

### 2. Update Frontend Configuration
In both `src/auth/Login.jsx` and `src/auth/Signup.jsx`, replace:
```jsx
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID_HERE";
```

With your actual Google Client ID:
```jsx
const GOOGLE_CLIENT_ID = "your-actual-client-id-here.apps.googleusercontent.com";
```

## Backend Configuration
The backend automatically:
- Creates new users on first Google login
- Issues JWT tokens for authenticated sessions
- Stores user info (name, email) in the database

No additional backend configuration needed!

## Testing
1. Start the backend server
2. Start the frontend dev server: `npm run dev`
3. Navigate to login/signup page
4. Click the Google button
5. Authenticate with your Google account
6. Should be redirected to dashboard with token saved

## How It Works
1. User clicks Google login button
2. Google OAuth flow opens → user authenticates
3. Frontend receives JWT token from Google
4. Frontend decodes token to extract user info (name, email)
5. Frontend sends info to backend `/api/auth/google-login`
6. Backend finds or creates user, issues JWT token
7. Token stored in localStorage, user redirected to dashboard
