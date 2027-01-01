// KiranaGPT Frontend - Formatting Utilities
// Utilities for formatting dates, currency, numbers, etc.

/**
 * Format currency in Indian Rupees
 * @param amount - Amount in rupees
 * @param showSymbol - Whether to show ₹ symbol
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number, showSymbol: boolean = true): string => {
  const formatted = new Intl.NumberFormat('en-IN', {
    style: showSymbol ? 'currency' : 'decimal',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return formatted;
};

/**
 * Format currency in compact form (1.2K, 3.5L, 1.2Cr)
 * @param amount - Amount in rupees
 * @returns Compact formatted string
 */
export const formatCurrencyCompact = (amount: number): string => {
  if (amount >= 10000000) {
    // Crores (1 Cr = 10 million)
    return `₹${(amount / 10000000).toFixed(1)}Cr`;
  } else if (amount >= 100000) {
    // Lakhs (1 L = 100 thousand)
    return `₹${(amount / 100000).toFixed(1)}L`;
  } else if (amount >= 1000) {
    // Thousands
    return `₹${(amount / 1000).toFixed(1)}K`;
  } else {
    return `₹${amount.toFixed(0)}`;
  }
};

/**
 * Format number with Indian numbering system (lakhs/crores)
 * @param num - Number to format
 * @returns Formatted number string
 */
export const formatNumber = (num: number): string => {
  return new Intl.NumberFormat('en-IN').format(num);
};

/**
 * Format percentage
 * @param value - Decimal value (e.g., 0.336 for 33.6%)
 * @param decimals - Number of decimal places
 * @returns Formatted percentage string
 */
export const formatPercentage = (value: number, decimals: number = 1): string => {
  return `${(value * 100).toFixed(decimals)}%`;
};

/**
 * Format date to Indian format (DD/MM/YYYY)
 * @param date - Date string or Date object
 * @returns Formatted date string
 */
export const formatDate = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

/**
 * Format date to readable format (e.g., "14 Feb 2026")
 * @param date - Date string or Date object
 * @returns Readable date string
 */
export const formatDateReadable = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

/**
 * Format time to 12-hour format (e.g., "2:30 PM")
 * @param date - Date string or Date object
 * @returns Formatted time string
 */
export const formatTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

/**
 * Format timestamp for messages (e.g., "2:30 PM" or "Yesterday")
 * @param date - Date string or Date object
 * @returns Formatted timestamp string
 */
export const formatMessageTimestamp = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));

  // If today, show time
  if (diffDays === 0) {
    return formatTime(d);
  }
  // If yesterday
  else if (diffDays === 1) {
    return 'Yesterday';
  }
  // If within a week, show day name
  else if (diffDays < 7) {
    return d.toLocaleDateString('en-IN', { weekday: 'long' });
  }
  // Otherwise show date
  else {
    return formatDate(d);
  }
};

/**
 * Format relative time (e.g., "2 minutes ago", "1 hour ago")
 * @param date - Date string or Date object
 * @returns Relative time string
 */
export const formatRelativeTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diff = now.getTime() - d.getTime();

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `${days} day${days > 1 ? 's' : ''} ago`;
  } else if (hours > 0) {
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  } else if (minutes > 0) {
    return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  } else {
    return 'Just now';
  }
};

/**
 * Format days of stock remaining
 * @param days - Number of days
 * @returns Formatted string
 */
export const formatDaysOfStock = (days: number): string => {
  if (days < 1) {
    const hours = Math.floor(days * 24);
    return `${hours} hour${hours !== 1 ? 's' : ''}`;
  } else if (days < 2) {
    return `${days.toFixed(1)} day`;
  } else {
    return `${days.toFixed(1)} days`;
  }
};

/**
 * Format phone number (Indian format)
 * @param phone - Phone number string
 * @returns Formatted phone number
 */
export const formatPhoneNumber = (phone: string): string => {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');

  // Format as +91 XXXXX XXXXX
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  } else if (cleaned.length === 12 && cleaned.startsWith('91')) {
    return `+91 ${cleaned.slice(2, 7)} ${cleaned.slice(7)}`;
  } else {
    return phone;
  }
};

/**
 * Format file size (bytes to human readable)
 * @param bytes - File size in bytes
 * @returns Formatted file size string
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) {
    return `${bytes} B`;
  } else if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  } else {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
};

/**
 * Truncate text with ellipsis
 * @param text - Text to truncate
 * @param maxLength - Maximum length
 * @returns Truncated text
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) {
    return text;
  }
  return text.slice(0, maxLength - 3) + '...';
};

/**
 * Format product name with local name
 * @param name - English product name
 * @param nameLocal - Local language name
 * @returns Combined formatted name
 */
export const formatProductName = (name: string, nameLocal?: string): string => {
  if (nameLocal && nameLocal !== name) {
    return `${name} (${nameLocal})`;
  }
  return name;
};

/**
 * Format UPI ID
 * @param upiId - UPI ID string
 * @returns Formatted UPI ID
 */
export const formatUpiId = (upiId: string): string => {
  return upiId.toLowerCase();
};

/**
 * Format order ID
 * @param orderId - Order ID string
 * @returns Formatted order ID for display
 */
export const formatOrderId = (orderId: string): string => {
  // Extract date and sequence from order ID like "ord_20260214_001"
  const parts = orderId.split('_');
  if (parts.length === 3 && parts[0] === 'ord') {
    const dateStr = parts[1];
    const seq = parts[2];
    const year = dateStr.slice(0, 4);
    const month = dateStr.slice(4, 6);
    const day = dateStr.slice(6, 8);
    return `#${seq} (${day}/${month}/${year})`;
  }
  return orderId;
};

/**
 * Capitalize first letter of each word
 * @param text - Text to capitalize
 * @returns Capitalized text
 */
export const capitalizeWords = (text: string): string => {
  return text
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Format inventory status label
 * @param status - Inventory status
 * @returns Formatted status label
 */
export const formatInventoryStatus = (status: 'critical' | 'warning' | 'healthy'): string => {
  const statusMap = {
    critical: 'Critical',
    warning: 'Low Stock',
    healthy: 'In Stock',
  };
  return statusMap[status];
};

/**
 * Format quantity with unit
 * @param quantity - Quantity number
 * @param unit - Unit string (e.g., "packets", "kg")
 * @returns Formatted quantity string
 */
export const formatQuantity = (quantity: number, unit: string): string => {
  return `${quantity} ${unit}`;
};

/**
 * Parse and format duration (seconds to readable format)
 * @param seconds - Duration in seconds
 * @returns Formatted duration string
 */
export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  if (mins > 0) {
    return `${mins}:${String(secs).padStart(2, '0')}`;
  } else {
    return `0:${String(secs).padStart(2, '0')}`;
  }
};
