import React from "react";
import { PRODUCT_TABS } from "../../utils/constants";
import { formatNumber } from "../../utils/formatters";

export const ProductTabs = ({
  product,
  activeTab,
  onTabChange,
  tabs = PRODUCT_TABS,
}) => {
  const getTabLabel = (tab) => {
    if (tab.id === "reviews") {
      return `Reviews (${formatNumber(product.rating_count)})`;
    }
    return tab.label;
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden">
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="flex space-x-8 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-violet-500 text-violet-600 dark:text-violet-400"
                  : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
              }`}
            >
              {getTabLabel(tab)}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6">
        <TabContent activeTab={activeTab} product={product} />
      </div>
    </div>
  );
};

const TabContent = ({ activeTab, product }) => {
  switch (activeTab) {
    case "description":
      return (
        <div className="prose dark:prose-invert max-w-none">
          <div
            className="text-gray-600 dark:text-gray-400 leading-relaxed"
            dangerouslySetInnerHTML={{
              __html: product.description || product.short_description,
            }}
          />
        </div>
      );

    case "specifications":
      return <SpecificationsTab product={product} />;

    case "reviews":
      return <ReviewsTab product={product} />;

    case "shipping":
      return <ShippingTab product={product} />;

    default:
      return <div>Tab content not found</div>;
  }
};

const SpecificationsTab = ({ product }) => (
  <div className="space-y-4">
    <div className="grid md:grid-cols-2 gap-6">
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
          Product Details
        </h4>
        <dl className="space-y-2">
          {product.sku && (
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">SKU:</dt>
              <dd className="text-gray-900 dark:text-white font-medium">
                {product.sku}
              </dd>
            </div>
          )}
          {product.weight && (
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">Weight:</dt>
              <dd className="text-gray-900 dark:text-white font-medium">
                {product.weight}
              </dd>
            </div>
          )}
          {product.dimensions && (
            <div className="flex justify-between">
              <dt className="text-gray-600 dark:text-gray-400">Dimensions:</dt>
              <dd className="text-gray-900 dark:text-white font-medium">
                {product.dimensions.length} × {product.dimensions.width} ×{" "}
                {product.dimensions.height} cm
              </dd>
            </div>
          )}
        </dl>
      </div>

      {product.categories?.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
            Categories
          </h4>
          <div className="flex flex-wrap gap-2">
            {product.categories.map((category) => (
              <span
                key={category.id || `category-${index}`}
                className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
              >
                {category.name}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

const ReviewsTab = ({ product }) => (
  <div className="text-center py-8">
    <p className="text-gray-600 dark:text-gray-400 mb-4">
      Reviews integration would go here. Connect with your review system or
      WooCommerce reviews.
    </p>
    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
      <p className="text-blue-800 dark:text-blue-300 text-sm">
        Average Rating: {product.rating}/5 ({formatNumber(product.rating_count)}{" "}
        reviews)
      </p>
    </div>
  </div>
);

const ShippingTab = ({ product }) => (
  <div className="space-y-4">
    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl">
      <h4 className="font-semibold text-blue-900 dark:text-blue-400 mb-2">
        Shipping Information
      </h4>
      <p className="text-blue-800 dark:text-blue-300 text-sm">
        {product.shipping_class
          ? `This item ships via ${product.shipping_class} delivery.`
          : "Standard shipping applies to this item."}{" "}
        Free shipping available on orders over $100.
      </p>
    </div>
  </div>
);
