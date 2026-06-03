# 🔑 Authentication & Login System - Quick Reference

## Login Flow Diagram

```
USER ENTERS CREDENTIALS
    ↓
frontend/pages/Login.jsx
    ├─ Form submits email + password
    └─ Calls useAuth().login()
    ↓
frontend/context/AuthContext.jsx
    ├─ POST /api/auth/login
    └─ axios sends to backend
    ↓
backend/routes/auth.js
    ├─ Receives { email, password }
    ├─ Finds user in MongoDB
    ├─ Compares hashed password (bcryptjs)
    └─ Generates JWT token
    ↓
frontend/context/AuthContext.jsx
    ├─ Saves token to localStorage
    ├─ Updates user state
    └─ Returns { token, user }
    ↓
frontend/pages/Login.jsx
    ├─ Shows success toast
    └─ Navigates to "/"
    ↓
frontend/App.jsx (RootRoute)
    ├─ Checks useAuth().user
    ├─ Is not null → Shows Dashboard
    └─ Is null → Shows Landing page
```

---

## Authentication Files

### Backend Files
| File | Purpose | Key Exports |
|------|---------|-------------|
| `backend/routes/auth.js` | Endpoints | POST /register, /login, GET /user, /users |
| `backend/middleware/auth.js` | Verification | `auth()` middleware, `authorize(roles)` |
| `backend/models/User.js` | Schema | User model with bcrypt hashing |

### Frontend Files
| File | Purpose | Key Functions |
|------|---------|----------------|
| `frontend/src/context/AuthContext.jsx` | State | `login()`, `register()`, `logout()`, `useAuth()` |
| `frontend/src/pages/Login.jsx` | UI | Login form with animations |
| `frontend/src/api/axios.js` | HTTP | Token injection in headers |

---

## API Endpoints

### POST /api/auth/register
**Create new user account**

**Request**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "Accountant",
  "branch": "507f1f77bcf86cd799439011"  // MongoDB ObjectId (optional)
}
```

**Response** (201):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Accountant",
    "branch": "507f1f77bcf86cd799439011"
  }
}
```

### POST /api/auth/login
**Authenticate user**

**Request**:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response** (200):
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Accountant",
    "branch": "507f1f77bcf86cd799439011"
  }
}
```

**Error** (400):
```json
{
  "message": "Invalid credentials"
}
```

### GET /api/auth/user
**Get current user (protected)**

**Headers**:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response** (200):
```json
{
  "id": "507f1f77bcf86cd799439012",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "Accountant",
  "branch": "507f1f77bcf86cd799439011",
  "createdAt": "2026-05-20T10:30:00.000Z"
}
```

### GET /api/auth/users
**List all users (protected)**

**Headers**:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response** (200):
```json
[
  {
    "id": "507f1f77bcf86cd799439012",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "Accountant",
    "branch": "507f1f77bcf86cd799439011",
    "createdAt": "2026-05-20T10:30:00.000Z"
  },
  { /* more users */ }
]
```

---

## Token Structure

### JWT Payload
```javascript
{
  id: "507f1f77bcf86cd799439012",  // User MongoDB _id
  iat: 1716200400,                 // Issued at (timestamp)
  exp: 1716286800                  // Expires at (24 hours later)
}
```

### Token Location
```javascript
// Stored in browser
localStorage.getItem('token')
// Returns: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMiIsImlhdCI6MTcxNjIwMDQwMCwiZXhwIjoxNzE2Mjg2ODAwfQ.abc123..."

// Used in requests
Authorization: Bearer <token>
```

---

## Protected Routes

### Frontend Route Protection

```javascript
// App.jsx
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <LoadingScreen message="Authenticating session..." />;
  if (!user) return <Navigate to="/login" />;  // Redirect if not auth
  
  return <Layout>{children}</Layout>;
};

// Usage
<Route 
  path="/invoices" 
  element={<ProtectedRoute><Invoices /></ProtectedRoute>} 
/>
```

### Backend Route Protection

```javascript
// routes/invoices.js
const { auth, authorize } = require('../middleware/auth');

// Protected route
router.get('/', auth, async (req, res) => {
  // req.user is populated by middleware
  // User is verified
});

// Role-protected route
router.post('/', auth, authorize('Manager'), async (req, res) => {
  // Only Managers can create
});
```

---

## Available Roles

| Role | Purpose |
|------|---------|
| **Admin** | Full system access |
| **Manager** | Branch management |
| **Accountant** | Ledger entry & reporting |
| **Auditor** | Read-only compliance |
| **Financial Analyst** | Analysis & forecasting |
| **Approval Officer** | Workflow approvals |
| **Branch Director** | Branch-level operations |
| **AI Monitoring Agent** | Anomaly detection |

---

## Password Security

### Hashing Process
```javascript
// backend/models/User.js
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  
  // Hash with bcryptjs (10 salt rounds)
  this.password = await bcrypt.hash(this.password, 10);
});
```

**What happens**:
1. User enters password: `"MyPassword123"`
2. bcryptjs generates random salt
3. Hashes: `bcrypt.hash("MyPassword123", 10)`
4. Stored in DB: `$2a$10$abcdefghijklmnopqrstuvwxyz1234567890...`
5. Never stored plaintext

### Login Verification
```javascript
userSchema.methods.comparePassword = async function(candidatePassword) {
  // Safely compares without reversing hash
  return await bcrypt.compare(candidatePassword, this.password);
};
```

**What happens**:
1. User enters: `"MyPassword123"`
2. Compares with stored hash
3. Returns `true` or `false` (never shows hash)
4. If true → Generate token
5. If false → "Invalid credentials" error

---

## Logout Process

### Frontend
```javascript
// In AuthContext
const logout = () => {
  localStorage.removeItem('token');  // Clear token
  setUser(null);                     // Clear state
  // Optional: navigate to login
};
```

### Result
```javascript
// After logout
localStorage.getItem('token')  // Returns: null
useAuth().user                 // Returns: null

// Next route check
if (!user) return <Navigate to="/login" />;
```

---

## Error Handling

### Common Errors

| Status | Message | Cause | Solution |
|--------|---------|-------|----------|
| 400 | "User already exists" | Email in use | Use different email |
| 400 | "Invalid credentials" | Wrong email/password | Check credentials |
| 401 | "No authentication token" | Missing Authorization header | Login first |
| 401 | "Token is not valid" | Bad/expired token | Logout & login again |
| 403 | "Forbidden: You do not have required role" | Wrong role | Use correct account |

### Frontend Error Toast
```javascript
try {
  await login(email, password);
  toast.success('System link established.');
  navigate('/');
} catch (err) {
  toast.error(err.response?.data?.message || 'Authorization failed');
}
```

---

## Session Management

### Auto-Login on Page Load
```javascript
// AuthContext useEffect
useEffect(() => {
  const fetchUser = async () => {
    const token = localStorage.getItem('token');
    
    if (token) {
      try {
        // Verify token is still valid
        const res = await api.get('/auth/user');
        setUser(res.data);
      } catch (err) {
        // Token expired or invalid
        localStorage.removeItem('token');
        setUser(null);
      }
    }
    
    setLoading(false);
  };
  
  fetchUser();
}, []);
```

### Keep Session Alive
```javascript
// Token expires in 24 hours
// Manual logout available anytime
// No automatic refresh mechanism in current build
```

---

## Testing Logins

### Test Cases

**Test 1: Valid Credentials**
```
Email: user@example.com
Password: correctpassword
Expected: Logged in, redirected to dashboard
```

**Test 2: Wrong Password**
```
Email: user@example.com
Password: wrongpassword
Expected: Error toast "Invalid credentials"
```

**Test 3: Non-existent Email**
```
Email: nonexistent@example.com
Password: anypassword
Expected: Error toast "Invalid credentials"
```

**Test 4: After Logout**
```
Actions:
1. Login successfully
2. Click logout
3. Try accessing protected route
Expected: Redirected to login page
```

**Test 5: Token Expiry**
```
Actions:
1. Login
2. Wait 24+ hours (or manually test with expired token)
3. Make protected request
Expected: Redirect to login, "Token is not valid"
```

---

## Security Checklist

- ✅ Passwords hashed with bcryptjs (10 rounds)
- ✅ JWT signed with secret key
- ✅ Token stored in localStorage (client-side)
- ✅ Token sent in Authorization header
- ✅ Token verified on protected routes
- ✅ Password never exposed in API responses
- ✅ Role validation on backend
- ✅ CORS configured for requests
- ✅ 24-hour token expiration
- ⚠️ Consider: HTTPS for production
- ⚠️ Consider: Refresh token mechanism

---

## Troubleshooting

### "No authentication token" error
```javascript
// Check 1: Is localStorage populated?
console.log(localStorage.getItem('token'));

// Check 2: Is Authorization header sent?
// Open DevTools → Network → See Request Headers

// Check 3: Did login succeed?
console.log('Login response:', response);
```

### "Token is not valid" error
```javascript
// Token might be expired (24 hours)
// Clear localStorage and login again
localStorage.clear();

// Or check token expiration:
const decoded = jwt_decode(token);
console.log('Expires at:', new Date(decoded.exp * 1000));
```

### Page refreshes but user is null
```javascript
// AuthContext is fetching user from /api/auth/user
// Check if:
1. Token is in localStorage
2. Backend is running
3. JWT_SECRET env var is set
4. MongoDB connection is working
```

---

**Quick Links**:
- Login Form: `frontend/src/pages/Login.jsx`
- Auth State: `frontend/src/context/AuthContext.jsx`
- Auth Routes: `backend/routes/auth.js`
- Middleware: `backend/middleware/auth.js`
- User Model: `backend/models/User.js`

---

**Updated**: 2026-05-20
