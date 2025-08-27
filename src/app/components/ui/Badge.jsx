import React from "react";

const Badge = ({ icon: Icon, text }) => (
  <div className="inline-flex items-center bg-gradient-to-r from-violet-100 to-purple-100 rounded-full px-6 py-2 mb-6">
    <Icon className="w-4 h-4 text-violet-600 mr-2" />
    <span className="text-violet-800 font-medium">{text}</span>
  </div>
);

export default Badge;
