import React, { memo } from "react";
import { CONTACT_INFO, WHY_CHOOSE_US } from "@/app/configs/contactData";

export const ContactInfoCard = memo(() => (
  <aside className="lg:col-span-2 space-y-6" role="complementary">
    <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8">
      <h2 className="text-2xl font-bold text-white mb-6">
        Contact Information
      </h2>
      <div className="space-y-6" role="list">
        {CONTACT_INFO.map((info, index) => (
          <div
            key={`contact-${index}`}
            className="flex items-start space-x-4 group"
            role="listitem"
          >
            <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-white/20 transition-all duration-300 group-hover:scale-110">
              <div className="text-white" aria-hidden="true">
                {info.icon}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-1">{info.title}</h3>
              <p className="text-purple-100 font-medium">{info.content}</p>
              <p className="text-purple-200 text-sm">{info.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8">
      <h3 className="text-xl font-bold text-white mb-4">Why Choose Us?</h3>
      <ul className="space-y-3 text-purple-100" role="list">
        {WHY_CHOOSE_US.map((item, index) => (
          <li
            key={`benefit-${index}`}
            className="flex items-center space-x-3"
            role="listitem"
          >
            <div
              className="w-2 h-2 bg-purple-300 rounded-full flex-shrink-0"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </aside>
));

ContactInfoCard.displayName = "ContactInfoCard";
