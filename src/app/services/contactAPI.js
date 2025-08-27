/**
 * API service for contact form submissions
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "/api";
const CONTACT_ENDPOINT = `${API_BASE_URL}/contact`;

// API configuration
const defaultConfig = {
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 seconds
};

// Create API client with error handling
class ContactAPI {
  constructor(config = {}) {
    this.config = { ...defaultConfig, ...config };
  }

  async submitContactForm(formData) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(
        () => controller.abort(),
        this.config.timeout
      );

      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: this.config.headers,
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
          userAgent: navigator.userAgent,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.message || `HTTP error! status: ${response.status}`
        );
      }

      const result = await response.json();
      return {
        success: true,
        data: result,
        message: result.message || "Message sent successfully!",
      };
    } catch (error) {
      console.error("Contact form submission error:", error);

      if (error.name === "AbortError") {
        throw new Error("Request timeout. Please try again.");
      }

      if (!navigator.onLine) {
        throw new Error(
          "No internet connection. Please check your network and try again."
        );
      }

      throw new Error(
        error.message || "Failed to send message. Please try again."
      );
    }
  }

  // Validate form data before sending
  validateFormData(formData) {
    const required = ["name", "email", "subject", "message"];
    const missing = required.filter((field) => !formData[field]?.trim());

    if (missing.length > 0) {
      throw new Error(`Missing required fields: ${missing.join(", ")}`);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      throw new Error("Invalid email format");
    }

    if (formData.message.length > 5000) {
      throw new Error("Message is too long (maximum 5000 characters)");
    }

    return true;
  }

  // Subscribe to newsletter (optional feature)
  async subscribeNewsletter(email) {
    try {
      const response = await fetch(`${API_BASE_URL}/newsletter`, {
        method: "POST",
        headers: this.config.headers,
        body: JSON.stringify({ email }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      throw error;
    }
  }

  // Get contact information
  async getContactInfo() {
    try {
      const response = await fetch(`${API_BASE_URL}/contact-info`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Get contact info error:", error);
      // Return fallback data
      return {
        email: "hello@company.com",
        phone: "+1 (555) 123-4567",
        address: "123 Business Ave, New York, NY 10001",
        hours: "Mon-Fri 9AM-6PM EST",
      };
    }
  }
}

// Create singleton instance
const contactAPI = new ContactAPI();

// Export individual methods for easier usage
export const submitContactForm = (formData) => {
  contactAPI.validateFormData(formData);
  return contactAPI.submitContactForm(formData);
};

export const subscribeNewsletter = (email) =>
  contactAPI.subscribeNewsletter(email);
export const getContactInfo = () => contactAPI.getContactInfo();

// Export the class for custom configurations
export { ContactAPI };

// Mock API function for development/testing
export const mockSubmitContactForm = async (formData) => {
  // Simulate network delay
  await new Promise((resolve) =>
    setTimeout(resolve, 1500 + Math.random() * 1000)
  );

  // Simulate occasional errors for testing
  if (Math.random() < 0.1) {
    throw new Error("Network error occurred. Please try again.");
  }

  return {
    success: true,
    data: { id: Date.now(), ...formData },
    message: "Message sent successfully!",
  };
};
