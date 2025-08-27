import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Users,
  Award,
  Zap,
  Shield,
  Sparkles,
} from "lucide-react";

// Stats for header section
export const STATS = [
  {
    icon: <Users className="w-6 h-6" />,
    value: "500+",
    label: "Happy Clients",
  },
  {
    icon: <Award className="w-6 h-6" />,
    value: "98%",
    label: "Success Rate",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    value: "24/7",
    label: "Support",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    value: "100%",
    label: "Secure",
  },
];

// Contact information
export const CONTACT_INFO = [
  {
    icon: <Mail className="w-5 h-5" />,
    title: "Email Us",
    content: "hello@company.com",
    description: "We'll respond within 24 hours",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    title: "Call Us",
    content: "+1 (555) 123-4567",
    description: "Mon-Fri 9AM-6PM EST",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Visit Us",
    content: "123 Business Ave",
    description: "New York, NY 10001",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Working Hours",
    content: "9:00 AM - 6:00 PM",
    description: "Monday to Friday",
  },
];

// Why choose us section
export const WHY_CHOOSE_US = [
  "Expert team with 10+ years experience",
  "24/7 customer support available",
  "100% satisfaction guarantee",
  "Fast turnaround times",
  "Competitive pricing",
  "Custom solutions for your needs",
];

// Floating particles configuration
export const PARTICLES = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: `${Math.random() * 5}s`,
  duration: `${3 + Math.random() * 4}s`,
}));

// Form validation patterns
export const VALIDATION_PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[\+]?[1-9][\d]{0,15}$/,
};

// Form field configurations
export const FORM_FIELDS = {
  name: {
    label: "Name",
    type: "text",
    placeholder: "Your full name",
    required: true,
  },
  email: {
    label: "Email",
    type: "email",
    placeholder: "your@email.com",
    required: true,
  },
  phone: {
    label: "Phone",
    type: "tel",
    placeholder: "(555) 123-4567",
    required: false,
  },
  subject: {
    label: "Subject",
    type: "text",
    placeholder: "What's this about?",
    required: true,
  },
  message: {
    label: "Message",
    type: "textarea",
    placeholder: "Tell us about your project or how we can help...",
    required: true,
    rows: 6,
  },
};
