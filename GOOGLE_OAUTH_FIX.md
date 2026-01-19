# Google OAuth Configuration for Docker Setup

## The Problem
You're seeing "Missing required parameter: client_id" because the Google OAuth configuration needs to be updated for your Docker environment.

## Solution: Update Google Cloud Console

### Step 1: Go to Google Cloud Console
1. Visit: https://console.cloud.google.com/
2. Select your project
3. Go to **APIs & Services** → **Credentials**
4. Click on your OAuth 2.0 Client ID

### Step 2: Update Authorized JavaScript Origins
Add these origins:
```
http://localhost
http://localhost:80
http://localhost:5173
```

### Step 3: Update Authorized Redirect URIs
Add these redirect URIs:
```
http://localhost/login
http://localhost/signup
http://localhost/dashboard
http://localhost:5173/login
http://localhost:5173/signup
http://localhost:5173/dashboard
```

### Step 4: Save Changes
Click **Save** at the bottom of the page.

### Step 5: Rebuild Frontend (Important!)
The frontend needs to be rebuilt with the environment variable:
```bash
docker-compose build frontend
docker-compose up -d
```

## Why This Happens
- Frontend uses `VITE_GOOGLE_CLIENT_ID` environment variable
- This variable must be set at **build time** (not runtime)
- Docker containers serve on different ports than development
- Google OAuth requires exact origin/redirect URL matches

## Verification Steps
1. Check frontend logs: `docker-compose logs frontend`
2. Open browser console on login page
3. Look for the Google Client ID being loaded
4. Test Google login button

## Current Configuration
- **Client ID**: 944389093288-l5lpqmfdn4e6rm8c4j0devttp77m5kkh.apps.googleusercontent.com
- **Frontend Port**: 80 (http://localhost)
- **Backend Port**: 8080 (http://localhost:8080)
- **Environment File**: Created at `ExpenseTrackerFrontend/frontend/.env`

## If Still Not Working
1. Clear browser cache and cookies
2. Try in incognito/private window
3. Check that `.env` file exists in `ExpenseTrackerFrontend/frontend/`
4. Verify the file contains: `VITE_GOOGLE_CLIENT_ID=944389093288-l5lpqmfdn4e6rm8c4j0devttp77m5kkh.apps.googleusercontent.com`
