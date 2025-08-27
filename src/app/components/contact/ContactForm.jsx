"use client";

import React, { useState, useCallback, useMemo } from "react";
import { Send, CheckCircle } from "lucide-react";
import { VALIDATION_PATTERNS, FORM_FIELDS } from "@/app/configs/contactData";
export const ContactForm = () => {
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

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();

      if (!validateForm()) {
        return;
      }

      setIsSubmitting(true);

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Here you would typically make an actual API call
        // const response = await fetch('/api/contact', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(formData)
        // });

        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
        setErrors({});
      } catch (error) {
        console.error("Form submission error:", error);
        setErrors({ submit: "Failed to send message. Please try again." });
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, validateForm]
  );

  const handleNewMessage = useCallback(() => {
    setSubmitted(false);
  }, []);

  const inputClass = useMemo(
    () =>
      "w-full px-4 py-3 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent backdrop-blur-sm transition-all duration-300",
    []
  );

  const errorInputClass = useMemo(
    () => `${inputClass} border-red-400 focus:ring-red-400`,
    [inputClass]
  );

  if (submitted) {
    return (
      <div className="text-center py-12" role="status" aria-live="polite">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-8 h-8 text-white" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
        <p className="text-purple-200 mb-6">
          Thank you for reaching out. We'll get back to you within 24 hours.
        </p>
        <button
          onClick={handleNewMessage}
          className="px-6 py-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
          aria-label="Send another message"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="name" className="block text-white font-medium">
            {FORM_FIELDS.name.label}{" "}
            {FORM_FIELDS.name.required && (
              <span className="text-red-300">*</span>
            )}
          </label>
          <input
            id="name"
            type={FORM_FIELDS.name.type}
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            required={FORM_FIELDS.name.required}
            className={errors.name ? errorInputClass : inputClass}
            placeholder={FORM_FIELDS.name.placeholder}
            aria-describedby={errors.name ? "name-error" : undefined}
            aria-invalid={!!errors.name}
          />
          {errors.name && (
            <p id="name-error" className="text-red-300 text-sm" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="block text-white font-medium">
            {FORM_FIELDS.email.label}{" "}
            {FORM_FIELDS.email.required && (
              <span className="text-red-300">*</span>
            )}
          </label>
          <input
            id="email"
            type={FORM_FIELDS.email.type}
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required={FORM_FIELDS.email.required}
            className={errors.email ? errorInputClass : inputClass}
            placeholder={FORM_FIELDS.email.placeholder}
            aria-describedby={errors.email ? "email-error" : undefined}
            aria-invalid={!!errors.email}
          />
          {errors.email && (
            <p id="email-error" className="text-red-300 text-sm" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="phone" className="block text-white font-medium">
            {FORM_FIELDS.phone.label}
          </label>
          <input
            id="phone"
            type={FORM_FIELDS.phone.type}
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className={errors.phone ? errorInputClass : inputClass}
            placeholder={FORM_FIELDS.phone.placeholder}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && (
            <p id="phone-error" className="text-red-300 text-sm" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="block text-white font-medium">
            {FORM_FIELDS.subject.label}{" "}
            {FORM_FIELDS.subject.required && (
              <span className="text-red-300">*</span>
            )}
          </label>
          <input
            id="subject"
            type={FORM_FIELDS.subject.type}
            name="subject"
            value={formData.subject}
            onChange={handleInputChange}
            required={FORM_FIELDS.subject.required}
            className={errors.subject ? errorInputClass : inputClass}
            placeholder={FORM_FIELDS.subject.placeholder}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            aria-invalid={!!errors.subject}
          />
          {errors.subject && (
            <p id="subject-error" className="text-red-300 text-sm" role="alert">
              {errors.subject}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block text-white font-medium">
          {FORM_FIELDS.message.label}{" "}
          {FORM_FIELDS.message.required && (
            <span className="text-red-300">*</span>
          )}
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          required={FORM_FIELDS.message.required}
          rows={FORM_FIELDS.message.rows}
          className={`${
            errors.message ? errorInputClass : inputClass
          } resize-none`}
          placeholder={FORM_FIELDS.message.placeholder}
          aria-describedby={errors.message ? "message-error" : undefined}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p id="message-error" className="text-red-300 text-sm" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      {errors.submit && (
        <div
          className="bg-red-500/20 border border-red-400/30 rounded-2xl p-4"
          role="alert"
        >
          <p className="text-red-300 text-sm">{errors.submit}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-gradient-to-r from-violet-500 to-violet-600 hover:from-violet-600 hover:to-violet-700 text-white font-semibold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 focus:outline-none focus:ring-2 focus:ring-violet-400"
        aria-label={isSubmitting ? "Sending message" : "Send message"}
      >
        {isSubmitting ? (
          <>
            <div
              className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"
              aria-hidden="true"
            />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-5 h-5" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
};
