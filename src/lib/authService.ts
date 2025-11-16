// Real Authentication Service using LocalStorage
import { User } from './mockData';

const USERS_STORAGE_KEY = 'techzo_users';
const CURRENT_USER_KEY = 'techzo_current_user';

// Helper to get all users from localStorage
const getStoredUsers = (): User[] => {
  try {
    const usersJson = localStorage.getItem(USERS_STORAGE_KEY);
    return usersJson ? JSON.parse(usersJson) : [];
  } catch (error) {
    console.error('Error reading users from storage:', error);
    return [];
  }
};

// Helper to save users to localStorage
const saveUsers = (users: User[]): void => {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users to storage:', error);
  }
};

// Real Authentication API
export const authService = {
  // Sign up - creates a new user account
  signup: async (
    name: string,
    email: string,
    phone: string,
    password: string,
    role: 'customer' | 'technician' | 'delivery' | 'admin'
  ): Promise<{ success: boolean; user?: User; error?: string }> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Validate inputs
    if (!name || !email || !phone || !password) {
      return { success: false, error: 'All fields are required' };
    }

    if (password.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }

    // Check if user already exists
    const existingUsers = getStoredUsers();
    const userExists = existingUsers.some(u => u.email === email);

    if (userExists) {
      return { success: false, error: 'Email already registered' };
    }

    // Create new user
    const newUser: User = {
      id: `USER_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      phone,
      role,
      password_hash: password, // In production, this should be hashed
      verified_status: true, // Auto-verify for demo purposes
      created_at: new Date().toISOString()
    };

    // Save to storage
    existingUsers.push(newUser);
    saveUsers(existingUsers);

    // Return user without password
    return { success: true, user: newUser };
  },

  // Login - authenticates existing user
  login: async (
    email: string,
    password: string,
    role: 'customer' | 'technician' | 'delivery' | 'admin'
  ): Promise<{ success: boolean; user?: User; error?: string }> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Validate inputs
    if (!email || !password) {
      return { success: false, error: 'Email and password are required' };
    }

    // Find user
    const users = getStoredUsers();
    const user = users.find(
      u => u.email === email && u.password_hash === password && u.role === role
    );

    if (!user) {
      return { success: false, error: 'Invalid email, password, or role' };
    }

    // Return user
    return { success: true, user };
  },

  // Get current logged-in user
  getCurrentUser: (): User | null => {
    try {
      const userJson = localStorage.getItem(CURRENT_USER_KEY);
      return userJson ? JSON.parse(userJson) : null;
    } catch (error) {
      console.error('Error reading current user:', error);
      return null;
    }
  },

  // Save current user to localStorage
  setCurrentUser: (user: User | null): void => {
    try {
      if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    } catch (error) {
      console.error('Error saving current user:', error);
    }
  },

  // Logout
  logout: (): void => {
    localStorage.removeItem(CURRENT_USER_KEY);
  },

  // Get all users (for admin purposes)
  getAllUsers: (): User[] => {
    return getStoredUsers();
  }
};
