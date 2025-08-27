import React from "react";

export const Breadcrumb = ({ product, onNavigate }) => {
  const breadcrumbs = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: product?.name || "Product", path: null },
  ];

  return (
    <div className="container mx-auto px-6 py-4">
      <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            {index > 0 && <span>/</span>}
            {crumb.path ? (
              <button
                onClick={() => onNavigate(crumb.path)}
                className="hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
              >
                {crumb.label}
              </button>
            ) : (
              <span className="text-gray-900 dark:text-white font-medium">
                {crumb.label}
              </span>
            )}
          </React.Fragment>
        ))}
      </nav>
    </div>
  );
};
