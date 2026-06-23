# MotoTrack - Complete Setup Guide

## Overview

MotoTrack is a comprehensive motorcycle expense tracking application with a React Native frontend and PHP/MySQL backend. This guide will walk you through setting up both components.

---

## Prerequisites

### For Frontend (React Native)
- Node.js 18+ and npm
- Expo Go app (iOS/Android)
- Android Studio or Xcode (optional, for testing)
- Code editor (VS Code recommended)

### For Backend (PHP + MySQL)
- XAMPP (Apache + MySQL + PHP)
- PHP 7.4+
- MySQL 5.7+
- Postman (optional, for API testing)

---

## Backend Setup (XAMPP)

### Step 1: Install XAMPP

1. Download XAMPP from [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. Install it following the default instructions
3. Default installation path:
   - Windows: `C:\xampp`
   - Mac: `/Applications/XAMPP`
   - Linux: `/opt/lampp`

### Step 2: Create Project Directory

1. Navigate to XAMPP's htdocs folder:
   ```bash
   cd C:\xampp\htdocs  # Windows
   cd /Applications/XAMPP/htdocs  # Mac
   cd /opt/lampp/htdocs  # Linux
   ```

2. Create a new directory for MotoTrack:
   ```bash
   mkdir mototrack
   cd mototrack
   ```

3. Copy the `backend` folder from this project into the htdocs/mototrack directory

### Step 3: Start XAMPP Services

**Windows:**
1. Open XAMPP Control Panel
2. Click "Start" button for Apache and MySQL
3. Wait for both services to show "Running" status

**Mac/Linux:**
1. Open Terminal
2. Run: `sudo /Applications/XAMPP/xamppfiles/xampp start` (Mac)
   or `sudo /opt/lampp/lampp start` (Linux)

### Step 4: Create Database

1. Open phpMyAdmin:
   - Go to: [http://localhost/phpmyadmin](http://localhost/phpmyadmin)
   - Default username: `root`
   - Default password: (blank/empty)

2. Import the database schema:
   - Click on "Import" tab
   - Choose the file: `backend/database.sql`
   - Click "Import" button

**OR** Create manually using SQL:
1. Click "New" in phpMyAdmin
2. Database name: `mototrack_db`
3. Collation: `utf8_general_ci`
4. Click "Create"
5. Go to "Import" tab
6. Import `database.sql`

### Step 5: Verify Backend

1. Test API endpoints:
   ```bash
   curl -X POST http://localhost/mototrack/backend/api/login.php \
     -H "Content-Type: application/json" \
     -d '{"username":"demo","password":"password123"}'
   ```

2. Expected response:
   ```json
   {
     "success": true,
     "message": "Login successful",
     "data": {
       "user": {
         "id": 1,
         "username": "demo",
         "fullname": "Demo User"
       },
       "token": "..."
     }
   }
   ```

---

## Frontend Setup (Expo React Native)

### Step 1: Install Dependencies

Navigate to the project root:
```bash
cd /path/to/MotoTrack
npm install
# or
yarn install
```

Wait for all dependencies to be installed. This may take several minutes.

### Step 2: Configure API URL

Open `src/constants/config.ts` and update the API URL:

```typescript
export const API_BASE_URL = 'http://192.168.1.100/mototrack/backend/api';
```

Replace `192.168.1.100` with your actual computer's IP address:

**Find your IP address:**

**Windows:**
```bash
ipconfig
# Look for "IPv4 Address" under your network adapter
```

**Mac/Linux:**
```bash
ifconfig
# Look for "inet" address (not 127.0.0.1)
```

### Step 3: Install Missing Packages

Some packages may need to be installed separately:

```bash
npm install axios
npm install @react-native-async-storage/async-storage
npm install @react-native-community/datetimepicker
```

### Step 4: Start Expo Dev Server

```bash
npx expo start
```

You should see output like:
```
 › Metro waiting on exp://192.168.1.100:19000
 › Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
 › Press 'a' to open Android emulator
 › Press 'i' to open iOS simulator
 › Press 'w' to open web client
 › Press 'c' to clear Metro bundler cache
 › Press 'q' to exit Metro bundler
```

---

## Testing on Physical Device (Android/iOS)

### Android (Recommended for first-time users)

1. Install Expo Go from Google Play Store
2. Open Expo Go app
3. Scan the QR code from the terminal where you ran `npm start`
4. The app will load on your device

### iOS

1. Install Expo Go from App Store
2. Open Expo Go app
3. Scan the QR code (use iPhone camera app if needed)
4. The app will load on your device

### Emulator (Alternative)

**Android Emulator:**
```bash
npm run android
# or
npx expo start -a
```

**iOS Simulator (Mac only):**
```bash
npm run ios
# or
npx expo start -i
```

---

## Login Credentials

**Demo Account:**
- Username: `demo`
- Password: `password123`

---

## API Endpoints

All endpoints require a Bearer token in the Authorization header.

### Authentication

**POST** `/login.php`
```json
{
  "username": "demo",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "username": "demo",
      "fullname": "Demo User"
    },
    "token": "..."
  }
}
```

### Expenses

**GET** `/expenses.php?category=Fuel&start_date=2024-01-01&end_date=2024-12-31`
- Returns list of expenses with optional filters

**POST** `/add_expense.php`
```json
{
  "category": "Fuel",
  "amount": 50.00,
  "description": "Gas fill up",
  "expense_date": "2024-01-15"
}
```

**PUT** `/update_expense.php?id=1`
```json
{
  "amount": 55.00,
  "description": "Updated gas fill up"
}
```

**DELETE** `/delete_expense.php?id=1`

### Reports

**GET** `/reports.php?start_date=2024-01-01&end_date=2024-12-31`
- Returns expense reports and statistics

---

## Troubleshooting

### Common Issues

**1. "Connection refused" error**
- Ensure Apache and MySQL are running in XAMPP
- Check if port 80 is available
- Try restarting XAMPP services

**2. "Database connection failed"**
- Verify MySQL is running
- Check database credentials in `backend/config/Database.php`
- Ensure `mototrack_db` database exists

**3. API returns 401 Unauthorized**
- Token may be expired or invalid
- Make sure to include Authorization header: `Bearer <token>`
- Try logging in again to get a new token

**4. App won't connect to backend**
- Verify your computer's IP address is correct
- Ensure both devices are on the same network
- Check firewall settings
- Try pinging your computer from the phone:
  ```bash
  ping 192.168.1.100  # Replace with your IP
  ```

**5. "Module not found" errors**
- Run `npm install` again
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` fresh

**6. Port already in use**
- Change Apache port in XAMPP config
- Or kill the process using port 80/443

---

## Database Structure

### Users Table
- `id`: Auto-increment primary key
- `username`: Unique username
- `password`: Bcrypt hashed password
- `fullname`: User's full name
- `email`: User's email
- `last_login`: Last login timestamp
- `created_at`: Account creation timestamp

### Expenses Table
- `id`: Auto-increment primary key
- `user_id`: Foreign key to users table
- `category`: Expense category (Fuel, Maintenance, etc.)
- `amount`: Expense amount in decimal
- `description`: Detailed description
- `expense_date`: Date of expense
- `created_at`: Record creation timestamp
- `updated_at`: Last update timestamp

### Categories
- Fuel
- Maintenance
- Repairs
- Insurance
- Registration
- Accessories
- Cleaning
- Parking
- Toll
- Other

---

## Project Structure

```
MotoTrack/
├── app/                    # Expo Router app directory
├── src/
│   ├── components/        # Reusable UI components
│   ├── context/          # React Context (Auth, Theme)
│   ├── hooks/            # Custom React hooks
│   ├── navigation/       # Navigation configuration
│   ├── screens/          # App screens/pages
│   ├── services/         # API and service layer
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   └── constants/        # App constants and theme
├── backend/
│   ├── api/              # API endpoint files
│   ├── config/           # Database and utility configuration
│   └── database.sql      # Database schema
├── package.json          # Frontend dependencies
├── tsconfig.json         # TypeScript configuration
├── app.json             # Expo configuration
└── README.md            # Project documentation
```

---

## Performance Optimization

### Frontend
- Images are lazy-loaded
- Screens use functional components with hooks
- Context API prevents unnecessary re-renders
- AsyncStorage caches user data

### Backend
- Database indexes on frequently queried fields
- Prepared statements prevent SQL injection
- Response compression enabled
- Token-based authentication

---

## Security Considerations

### Current Implementation (Development)
- Passwords are bcrypt hashed
- Token-based authentication
- CORS headers configured
- Input validation on all endpoints

### Production Recommendations
- Implement JWT tokens with expiration
- Use HTTPS instead of HTTP
- Add rate limiting to prevent brute force attacks
- Implement proper password reset mechanism
- Add two-factor authentication
- Regular security audits
- Data encryption at rest
- Implement proper error logging (not showing sensitive data)

---

## Next Steps

1. **Customize**: Modify colors, app name, and branding
2. **Add Features**: Implement additional expense categories or filtering
3. **Deploy**: 
   - Frontend: Expo EAS Build or TestFlight
   - Backend: Deploy to web hosting with HTTPS
4. **Monitor**: Set up logging and monitoring systems
5. **Update**: Keep dependencies up to date

---

## Support & Resources

### Useful Links
- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [XAMPP Documentation](https://www.apachefriends.org/index.html)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [PHP Documentation](https://www.php.net/manual/)

### Debug Tips
- Use `console.log()` in React Native for debugging
- Check XAMPP logs in `C:\xampp\apache\logs\`
- Use phpMyAdmin to verify database changes
- Test API endpoints with Postman
- Enable debug mode in Expo for detailed error messages

---

## Version Info

- **App Version**: 1.0.0
- **Frontend**: React Native with Expo
- **Backend**: PHP 7.4+
- **Database**: MySQL 5.7+
- **Last Updated**: 2024
