"use client";

import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const ContactInfo = () => (
  <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-violet-100">
    <h3 className="text-2xl font-bold text-gray-900 mb-6">
      Visit Our Flagship Store
    </h3>

    <div className="space-y-6">
      <div className="flex items-start">
        <MapPin className="w-6 h-6 text-violet-600 mr-4 mt-1" />
        <div>
          <h4 className="font-semibold text-gray-900">LuxeStore Flagship</h4>
          <p className="text-gray-600">
            123 Luxury Avenue
            <br />
            Fashion District, NY 10001
          </p>
        </div>
      </div>

      <div className="flex items-start">
        <Phone className="w-6 h-6 text-violet-600 mr-4 mt-1" />
        <div>
          <h4 className="font-semibold text-gray-900">Phone</h4>
          <p className="text-gray-600">+1 (555) 123-LUXE</p>
        </div>
      </div>

      <div className="flex items-start">
        <Mail className="w-6 h-6 text-violet-600 mr-4 mt-1" />
        <div>
          <h4 className="font-semibold text-gray-900">Email</h4>
          <p className="text-gray-600">hello@luxestore.com</p>
        </div>
      </div>
    </div>

    <div className="mt-8 p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-2xl">
      <p className="text-sm text-gray-600 text-center">
        <strong>Store Hours:</strong>
        <br />
        Mon-Fri: 10AM-8PM | Sat-Sun: 10AM-6PM
      </p>
    </div>
  </div>
);

export default ContactInfo;
