import React from "react";

export const AttributeSelector = ({
  attributes = [],
  selectedAttributes,
  onAttributeChange,
}) => {
  if (!attributes.length) return null;

  return (
    <>
      {attributes.map((attribute) => (
        <div
          key={attribute.id || attribute.name || attributeIndex}
          className="space-y-3"
        >
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {attribute.name}
          </h3>
          <div className="flex flex-wrap gap-2">
            {attribute.options.map((option) => (
              <button
                key={option}
                onClick={() => onAttributeChange(attribute.name, option)}
                className={`px-4 py-2 rounded-xl border-2 font-medium transition-all duration-300 ${
                  selectedAttributes[attribute.name] === option
                    ? "border-violet-500 bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400"
                    : "border-gray-200 dark:border-gray-700 hover:border-violet-300 dark:hover:border-violet-600 text-gray-700 dark:text-gray-300"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};
