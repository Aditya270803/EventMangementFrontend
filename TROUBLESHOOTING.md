# Backend Connection Troubleshooting Guide

## ✅ Diagnosis Results

**All backend services are running correctly:**
- ✅ Eureka Server: Port 8761
- ✅ API Gateway: Port 8080
- ✅ User Service: Port 8081
- ✅ Event Service: Port 8082  
- ✅ Booking Service: Port 8083

**API Gateway is responding correctly:**
- ✅ `GET /api/users` returns HTTP 200 OK
- ✅ CORS headers are correctly set
- ✅ `Access-Control-Allow-Origin: http://localhost:5174` is present

**Frontend configuration is correct:**
- ✅ `.env` has `VITE_API_BASE_URL=http://localhost:8080`
- ✅ `vite.config.js` has proxy configured
- ✅ Axios is configured to use the base URL

## 🔧 Solutions

### Solution 1: Restart the Frontend Dev Server (MOST LIKELY FIX)

The Vite dev server needs to be restarted to pick up environment variables.

1. **Stop the current dev server:**
   - Press `Ctrl+C` in the terminal where `npm run dev` is running

2. **Restart the dev server:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Refresh your browser:**
   - Open `http://localhost:5174`
   - Press `Ctrl+Shift+R` (hard refresh) to clear cache

### Solution 2: Clear Browser Cache

If restarting doesn't work:

1. **Open Browser DevTools:**
   - Press `F12` in your browser

2. **Open Network Tab:**
   - Click on the "Network" tab

3. **Disable Cache:**
   - Check "Disable cache" option

4. **Clear Browser Data:**
   - Chrome: `Ctrl+Shift+Delete`
   - Check "Cached images and files"
   - Click "Clear data"

5. **Hard Refresh:**
   - `Ctrl+Shift+R` or `Ctrl+F5`

### Solution 3: Check Browser Console

1. **Open Browser DevTools** (`F12`)

2. **Go to Console Tab**

3. **Look for errors:**
   - CORS errors?
   - Network errors?
   - 404 errors?

4. **Go to Network Tab:**
   - Try to create a user or load data
   - Look at the failed request
   - Check the request URL - is it correct?
   - Check the response - what error is returned?

### Solution 4: Test API Directly

**Test in a new browser tab:**

1. Open: `http://localhost:8080/api/users`
2. You should see JSON with user data
3. If this works, the backend is fine
4. If this doesn't work, restart backend services

### Solution 5: Verify Environment Variables

1. **Check if Vite is reading the .env file:**
   
   Add a console.log in `src/api/axiosConfig.js`:
   ```javascript
   console.log('API Base URL:', import.meta.env.VITE_API_BASE_URL);
   ```

2. **Restart dev server and check browser console**
   - It should print: `API Base URL: http://localhost:8080`
   - If it prints `undefined`, the .env file isn't being read

### Solution 6: Direct API Call Test

**Add this temporary test in `src/App.jsx`:**

```javascript
// Add at the top of App component
useEffect(() => {
  fetch('http://localhost:8080/api/users')
    .then(res => res.json())
    .then(data => console.log('Direct fetch works:', data))
    .catch(err => console.error('Direct fetch failed:', err));
}, []);
```

This will tell you if the issue is with Axios or the network.

## 🐛 Common Issues

### Issue: "No response from server"

**Cause:** Frontend dev server wasn't restarted after .env creation

**Fix:** Restart dev server

### Issue: CORS Error

**Cause:** API Gateway CORS not configured or using wrong origin

**Fix:** Already configured correctly - just restart both frontend and backend

### Issue: 404 Not Found

**Cause:** Wrong API endpoint or routing issue

**Fix:** Check network tab to see which URL is being called

### Issue: Cannot connect to localhost

**Cause:** Backend not running

**Fix:** Start all backend services

## ✅ Quick Verification Checklist

Run these commands to verify everything:

```bash
# 1. Check if backend is running
netstat -ano | findstr ":8080 :8761 :8081 :8082 :8083"

# 2. Test API directly
curl http://localhost:8080/api/users

# 3. Check frontend dev server is running
# Should see: Local: http://localhost:5174/

# 4. Test in browser
# Open: http://localhost:5174
# Open DevTools (F12)
# Check Console for errors
# Check Network tab for failed requests
```

## 📝 Expected Behavior

When everything works correctly:

1. **Dashboard loads:**
   - Shows statistics cards with numbers (or 0)
   - Shows "Recent Bookings" section

2. **Network tab shows:**
   - Multiple API calls to `http://localhost:8080/api/*`
   - All return HTTP 200 OK
   - Response contains JSON data

3. **Console shows:**
   - No errors
   - May show API base URL log

## 🚨 If Nothing Works

1. **Restart EVERYTHING:**
   ```bash
   # Stop frontend dev server (Ctrl+C)
   # Stop all backend services
   
   # Start backend again:
   # 1. Eureka Server
   # 2. API Gateway
   # 3. All microservices
   
   # Start frontend:
   cd frontend
   npm run dev
   ```

2. **Check firewall:**
   - Windows Firewall might block connections
   - Allow Java and Node.js through firewall

3. **Check localhost resolution:**
   - Try `127.0.0.1:8080` instead of `localhost:8080`
   - Update `.env` to use IP address

## 📞 Get More Info

**To get detailed error information:**

1. Open browser DevTools (F12)
2. Go to Network tab
3. Click on failed request
4. Look at:
   - **Headers** tab: Request URL, Method
   - **Response** tab: Error message
   - **Console** tab: JavaScript errors

**Share this information for more help:**
- Exact error message from console
- Failed request URL from Network tab
- Response status code (404, 500, etc.)
