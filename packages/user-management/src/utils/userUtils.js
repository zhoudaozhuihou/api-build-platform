// User utility functions

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate username format
 * @param {string} username - Username to validate
 * @returns {boolean} - True if valid username format
 */
export const validateUsername = (username) => {
  // Username should be 3-20 characters, alphanumeric and underscores only
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {object} - Validation result with isValid and errors
 */
export const validatePassword = (password) => {
  const errors = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Format user display name
 * @param {object} user - User object
 * @returns {string} - Formatted display name
 */
export const formatUserDisplayName = (user) => {
  if (user.profile && user.profile.firstName && user.profile.lastName) {
    return `${user.profile.firstName} ${user.profile.lastName}`;
  }
  return user.username || user.email || 'Unknown User';
};

/**
 * Get user status badge color
 * @param {string} status - User status
 * @returns {string} - Badge color class
 */
export const getUserStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case 'active':
      return 'success';
    case 'inactive':
      return 'warning';
    case 'suspended':
      return 'danger';
    case 'pending':
      return 'info';
    default:
      return 'secondary';
  }
};

/**
 * Get user role display name
 * @param {string} role - User role
 * @returns {string} - Formatted role name
 */
export const formatUserRole = (role) => {
  switch (role?.toLowerCase()) {
    case 'admin':
      return 'Administrator';
    case 'moderator':
      return 'Moderator';
    case 'user':
      return 'Regular User';
    case 'guest':
      return 'Guest';
    default:
      return role || 'Unknown';
  }
};

/**
 * Check if user has permission
 * @param {object} user - User object
 * @param {string} permission - Permission to check
 * @returns {boolean} - True if user has permission
 */
export const hasPermission = (user, permission) => {
  if (!user || !user.role) return false;
  
  // Admin has all permissions
  if (user.role === 'admin') return true;
  
  // Check specific permissions based on role
  const rolePermissions = {
    moderator: ['read', 'write', 'moderate'],
    user: ['read'],
    guest: []
  };
  
  const userPermissions = rolePermissions[user.role] || [];
  return userPermissions.includes(permission);
};

/**
 * Format last login time
 * @param {string} lastLogin - Last login timestamp
 * @returns {string} - Formatted time string
 */
export const formatLastLogin = (lastLogin) => {
  if (!lastLogin) return 'Never';
  
  const date = new Date(lastLogin);
  const now = new Date();
  const diffInMs = now - date;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
  
  if (diffInDays === 0) {
    return 'Today';
  } else if (diffInDays === 1) {
    return 'Yesterday';
  } else if (diffInDays < 7) {
    return `${diffInDays} days ago`;
  } else {
    return date.toLocaleDateString();
  }
};

/**
 * Generate user avatar initials
 * @param {object} user - User object
 * @returns {string} - User initials
 */
export const getUserInitials = (user) => {
  if (user.profile && user.profile.firstName && user.profile.lastName) {
    return `${user.profile.firstName.charAt(0)}${user.profile.lastName.charAt(0)}`.toUpperCase();
  }
  
  if (user.username) {
    return user.username.substring(0, 2).toUpperCase();
  }
  
  if (user.email) {
    return user.email.substring(0, 2).toUpperCase();
  }
  
  return 'U';
};

/**
 * Sort users by specified field
 * @param {array} users - Array of users
 * @param {string} field - Field to sort by
 * @param {string} direction - Sort direction ('asc' or 'desc')
 * @returns {array} - Sorted users array
 */
export const sortUsers = (users, field, direction = 'asc') => {
  return [...users].sort((a, b) => {
    let aValue = a[field];
    let bValue = b[field];
    
    // Handle nested fields like 'profile.firstName'
    if (field.includes('.')) {
      const fields = field.split('.');
      aValue = fields.reduce((obj, key) => obj?.[key], a);
      bValue = fields.reduce((obj, key) => obj?.[key], b);
    }
    
    // Handle null/undefined values
    if (aValue == null && bValue == null) return 0;
    if (aValue == null) return direction === 'asc' ? 1 : -1;
    if (bValue == null) return direction === 'asc' ? -1 : 1;
    
    // Convert to strings for comparison
    aValue = String(aValue).toLowerCase();
    bValue = String(bValue).toLowerCase();
    
    if (direction === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });
};

/**
 * Filter users by search term
 * @param {array} users - Array of users
 * @param {string} searchTerm - Search term
 * @returns {array} - Filtered users array
 */
export const filterUsers = (users, searchTerm) => {
  if (!searchTerm) return users;
  
  const term = searchTerm.toLowerCase();
  
  return users.filter(user => {
    const searchableFields = [
      user.username,
      user.email,
      user.role,
      user.profile?.firstName,
      user.profile?.lastName
    ];
    
    return searchableFields.some(field => 
      field && String(field).toLowerCase().includes(term)
    );
  });
};