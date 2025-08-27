/**
 * Utility functions for the contact page
 */

// Debounce function for form validation
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Format phone number for display
export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, "");
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Sanitize form data
export const sanitizeFormData = (data) => {
  const sanitized = {};
  Object.keys(data).forEach((key) => {
    if (typeof data[key] === "string") {
      sanitized[key] = data[key].trim().replace(/[<>]/g, "");
    } else {
      sanitized[key] = data[key];
    }
  });
  return sanitized;
};

// Generate unique ID for form elements
export const generateId = (prefix = "id") => {
  return `${prefix}_${Math.random().toString(36).substr(2, 9)}`;
};

// Check if form has unsaved changes
export const hasUnsavedChanges = (formData, initialData = {}) => {
  return Object.keys(formData).some(
    (key) => formData[key] !== (initialData[key] || "")
  );
};

// Create analytics event for form interactions
export const trackFormEvent = (eventName, data = {}) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, {
      event_category: "Contact Form",
      ...data,
    });
  }
};

// Get form field error message
export const getFieldError = (fieldName, value, required = false) => {
  if (required && !value?.trim()) {
    return `${fieldName} is required`;
  }

  if (
    fieldName.toLowerCase().includes("email") &&
    value &&
    !isValidEmail(value)
  ) {
    return "Please enter a valid email address";
  }

  if (fieldName.toLowerCase().includes("phone") && value) {
    const cleaned = value.replace(/[\s\-\(\)]/g, "");
    if (!/^\+?[\d]{10,15}$/.test(cleaned)) {
      return "Please enter a valid phone number";
    }
  }

  return "";
};

// Animation utilities
export const easeInOutCubic = (t) => {
  return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
};

// Scroll to element with smooth animation
export const scrollToElement = (elementId, offset = 0) => {
  const element = document.getElementById(elementId);
  if (element) {
    const targetPosition = element.offsetTop - offset;
    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  }
};
