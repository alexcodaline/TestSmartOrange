import React from "react";

export default function Filter({ activeFilter, onFilterChange }) {
  const filters = ["Усі", "Бізнес", "Comfort", "Premium"];

  return (
    <div className="flex flex-wrap gap-[60px] mb-[70px]">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`text-[24px] cursor-pointer font-semibold transition-all duration-200 ${
            activeFilter === filter

              ? "underline"
              : " "
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}