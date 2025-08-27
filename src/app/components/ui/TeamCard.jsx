"use client";

import React from "react";

const TeamCard = ({ name, role, bio, initials }) => (
  <div className="group text-center">
    <div className="relative mb-6 overflow-hidden rounded-3xl">
      <div className="w-full h-80 bg-gradient-to-br from-violet-400 to-purple-500 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
        <div className="text-6xl font-bold text-white">{initials}</div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-violet-700 transition-colors">
      {name}
    </h3>
    <p className="text-violet-600 font-medium mb-3">{role}</p>
    <p className="text-gray-600 text-sm leading-relaxed">{bio}</p>
  </div>
);

export default TeamCard;
