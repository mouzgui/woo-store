import { useState, useCallback } from "react";
import { VALIDATION_PATTERNS, FORM_FIELDS } from "../constants/contactData";

export const useContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = useCallback(
    (e) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));

      // Clear error when user starts typing
      if (errors[name]) {
        setErrors((prev) => ({ ...prev, [name]: "" }));
      }
    },
    [errors]
  );

  const validateField = useCallback((name, value) => {
    const field = FORM_FIELDS[name];

    if (field.required && !value.trim()) {
      return `${field.label} is required`;
    }

    if (name === "email" && value && !VALIDATION_PATTERNS.email.test(value)) {
      return "Please enter a valid email address";
    }

    if (
      name === "phone" &&
      value &&
      !VALIDATION_PATTERNS.phone.test(value.replace(/[\s\-\(\)]/g, ""))
    ) {
      return "Please enter a valid phone number";
    }

    return "";
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};
    let isValid = true;

    Object.keys(FORM_FIELDS).forEach((fieldName) => {
      const error = validateField(fieldName, formData[fieldName]);
      if (error) {
        newErrors[fieldName] = error;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [formData, validateField]);

  const submitForm = useCallback(
    async (submitHandler) => {
      if (!validateForm()) {
        return false;
      }

      setIsSubmitting(true);

      try {
        await submitHandler(formData);
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setErrors({});
        return true;
      } catch (error) {
        console.error("Form submission error:", error);
        setErrors({ submit: "Failed to send message. Please try again." });
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, validateForm]
  );

  const resetForm = useCallback(() => {
    setSubmitted(false);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    setErrors({});
  }, []);

  return {
    formData,
    errors,
    isSubmitting,
    submitted,
    handleInputChange,
    validateField,
    validateForm,
    submitForm,
    resetForm,
  };
};
