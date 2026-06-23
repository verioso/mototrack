# MotoTrack - Installation Checklist

## Pre-Installation
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] XAMPP downloaded and installed
- [ ] Expo Go app installed on smartphone
- [ ] Your computer's IP address available (`ipconfig` on Windows)

## Backend Setup

### 1. XAMPP Installation
- [ ] XAMPP installed successfully
- [ ] Apache module available
- [ ] MySQL module available
- [ ] PHP 7.4+ version

### 2. Database Setup
- [ ] XAMPP services started (Apache + MySQL)
- [ ] phpMyAdmin accessible at `http://localhost/phpmyadmin`
- [ ] `mototrack_db` database created
- [ ] `database.sql` imported successfully
- [ ] Demo user exists in database
- [ ] Sample expenses loaded

### 3. Backend Files
- [ ] `/backend/api/` folder copied to XAMPP htdocs
- [ ] `/backend/config/` folder copied to XAMPP htdocs
- [ ] All PHP files are readable
- [ ] File permissions set correctly

### 4. Backend Testing
- [ ] Login endpoint works: `POST http://localhost/mototrack/backend/api/login.php`
- [ ] Can login with demo credentials
- [ ] Token received in response
- [ ] Can fetch expenses with token
- [ ] CORS headers are present

## Frontend Setup

### 1. Dependencies Installation
- [ ] Ran `npm install`
- [ ] All dependencies installed without errors
- [ ] `axios` installed
- [ ] `@react-native-async-storage/async-storage` installed
- [ ] `@react-native-community/datetimepicker` installed
- [ ] No security vulnerabilities (`npm audit`)

### 2. Configuration
- [ ] Updated `src/constants/config.ts` with correct IP
- [ ] Verified IP address is accessible from phone
- [ ] API_BASE_URL is correct format
- [ ] No trailing slashes in API URL

### 3. Project Structure
- [ ] `src/screens/` contains all 8 screens
- [ ] `src/components/` contains UI components
- [ ] `src/services/` contains API services
- [ ] `src/hooks/` contains custom hooks
- [ ] `src/context/` contains state management
- [ ] All imports resolve correctly

## Testing

### Manual Testing
- [ ] App starts without errors
- [ ] Login screen displays correctly
- [ ] Can login with demo/password123
- [ ] Dashboard shows statistics
- [ ] Can add new expense
- [ ] Can view expense history
- [ ] Can search/filter expenses
- [ ] Can view expense details
- [ ] Can edit expense
- [ ] Can delete expense
- [ ] Can view reports
- [ ] Can view profile
- [ ] Can change password
- [ ] Can toggle dark mode
- [ ] Can logout

### Network Testing
- [ ] App connects to backend on same WiFi
- [ ] API responses are received
- [ ] No "Connection refused" errors
- [ ] No timeout errors
- [ ] Token is sent with requests

### UI Testing
- [ ] All screens render without errors
- [ ] Dark mode toggle works
- [ ] Navigation between screens works
- [ ] Buttons are clickable
- [ ] Form inputs accept text
- [ ] Date picker opens
- [ ] Error messages display correctly
- [ ] Loading indicators show

## Production Considerations

### Security
- [ ] Change demo credentials
- [ ] Update database credentials
- [ ] Disable debug mode
- [ ] Implement HTTPS
- [ ] Add rate limiting
- [ ] Regular backups scheduled

### Performance
- [ ] Database indexes created
- [ ] API response times < 1 second
- [ ] App load time < 3 seconds
- [ ] No console errors

### Deployment
- [ ] Frontend: Build and test APK
- [ ] Backend: Deploy to web hosting
- [ ] Update API URL for production
- [ ] SSL certificate installed
- [ ] Database backed up

## Troubleshooting Checklist

If experiencing issues:
- [ ] XAMPP services running (Apache + MySQL)
- [ ] phpMyAdmin accessible
- [ ] Database imported successfully
- [ ] Correct IP address in config
- [ ] Correct credentials in Database.php
- [ ] Phone on same WiFi as computer
- [ ] Firewall allows port 80
- [ ] No other app using port 80
- [ ] Phone can ping computer IP
- [ ] npm dependencies installed
- [ ] No TypeScript errors

## Final Verification

- [ ] User can login
- [ ] User can add expense
- [ ] User can view expenses
- [ ] User can edit expense
- [ ] User can delete expense
- [ ] User can view reports
- [ ] User can change password
- [ ] User can logout
- [ ] Dark mode works
- [ ] All features functional

## Documentation Checklist

- [ ] Read README.md
- [ ] Read SETUP_GUIDE.md
- [ ] Read DOCUMENTATION.md
- [ ] Understand API endpoints
- [ ] Know database structure
- [ ] Know folder structure
- [ ] Reviewed troubleshooting section

---

**Status**: ✅ Ready for Testing

**Estimated Time**: 30-45 minutes for complete setup

**Support**: Check documentation files for detailed instructions
