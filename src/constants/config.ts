// API Configuration
export const API_BASE_URL = 'http://localhost/mototrack/api';
// For physical device testing, use the actual IP of your computer instead of localhost

export const API_ENDPOINTS = {
  REGISTER: '/register.php',
  LOGIN: '/login.php',
  LOGOUT: '/logout.php',
  GET_EXPENSES: '/expenses.php',
  ADD_EXPENSE: '/add_expense.php',
  UPDATE_EXPENSE: '/update_expense.php',
  DELETE_EXPENSE: '/delete_expense.php',
  GET_REPORTS: '/reports.php',
  UPDATE_PASSWORD: '/update_password.php',
};

// Storage Keys
export const STORAGE_KEYS = {
  USER_TOKEN: 'mototrack_user_token',
  USER_DATA: 'mototrack_user_data',
  THEME_MODE: 'mototrack_theme_mode',
  BACKUP_DATA: 'mototrack_backup_data',
  AVATAR_URI: 'mototrack_avatar_uri',
};

// Numeric Constants
export const PAGINATION = {
  PAGE_SIZE: 20,
  INITIAL_PAGE: 1,
};

export const DEBOUNCE_TIME = 500;
export const REQUEST_TIMEOUT = 10000;
