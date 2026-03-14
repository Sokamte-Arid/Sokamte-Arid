import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const FilterSideBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    category: "",
    type: "",
    size: [],
    color: "",
    brand: [],
    minPrice: 0,
    maxPrice: 100,
  });

  const [priceRange, setPriceRange] = useState([0, 100]);

  const categories = ["printes", "tv", "projector"];
  const colors = ["white", "black", "red", "purple", "pink"];
  const sizes = ["A4", "A3"];
  const brands = ["Canon", "hp", "Hisense", "LG"];

  // ✅ Sync URL → State
  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);

    setFilters({
      category: params.category || "",
      type: params.type || "",
      size: params.size ? params.size.split(",") : [],
      color: params.color || "",
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: Number(params.minPrice) || 0,
      maxPrice: Number(params.maxPrice) || 100,
    });

    setPriceRange([
      Number(params.minPrice) || 0,
      Number(params.maxPrice) || 100,
    ]);
  }, [searchParams]);

  // ✅ Update URL Properly
  const updateURLParams = (newFilters) => {
    const params = new URLSearchParams();

    Object.entries(newFilters).forEach(([key, value]) => {
      if (Array.isArray(value) && value.length > 0) {
        params.set(key, value.join(","));
      } else if (
        value !== "" &&
        value !== 0 &&
        value !== null &&
        value !== undefined
      ) {
        params.set(key, value);
      }
    });

    setSearchParams(params);
  };

  // ✅ Handle radio + checkbox
  const handleFilterChange = (e) => {
    const { name, value, checked, type } = e.target;
    let newFilters = { ...filters };

    if (type === "checkbox") {
      const currentArray = newFilters[name] || [];

      if (checked) {
        newFilters[name] = [...currentArray, value];
      } else {
        newFilters[name] = currentArray.filter(
          (item) => item !== value
        );
      }
    } else {
      newFilters[name] = value;
    }

    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  // ✅ Handle color click
  const handleColorSelect = (color) => {
    const newFilters = { ...filters, color };
    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  // ✅ Handle price change
  const handlePriceChange = (e) => {
    const value = Number(e.target.value);

    setPriceRange([0, value]);

    const newFilters = {
      ...filters,
      minPrice: 0,
      maxPrice: value,
    };

    setFilters(newFilters);
    updateURLParams(newFilters);
  };

  return (
    <div className="p-4 w-64 bg-white shadow rounded-lg">
      <h3 className="text-xl font-medium text-gray-800 mb-4">
        Filter
      </h3>

      {/* Category */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">
          Category
        </label>
        {categories.map((category) => (
          <div key={category} className="flex items-center mb-1">
            <input
              type="radio"
              name="category"
              value={category}
              onChange={handleFilterChange}
              checked={filters.category === category}
              className="mr-2 h-4 w-4 text-blue-500"
            />
            <span className="text-gray-700">{category}</span>
          </div>
        ))}
      </div>

      {/* Color */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">
          Color
        </label>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => handleColorSelect(color)}
              className={`w-8 h-8 rounded-full border border-gray-300 transition hover:scale-105 ${
                filters.color === color
                  ? "ring-2 ring-blue-500"
                  : ""
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">
          Brand
        </label>
        {brands.map((brand) => (
          <div key={brand} className="flex items-center mb-1">
            <input
              type="checkbox"
              name="brand"
              value={brand}
              onChange={handleFilterChange}
              checked={filters.brand.includes(brand)}
              className="mr-2 h-4 w-4 text-blue-500"
            />
            <span className="text-gray-700">{brand}</span>
          </div>
        ))}
      </div>

      {/* Price */}
      <div className="mb-6">
        <label className="block text-gray-600 font-medium mb-2">
          Max Price: {priceRange[1]}
        </label>
        <input
          type="range"
          min={0}
          max={100}
          value={priceRange[1]}
          onChange={handlePriceChange}
          className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
        />
      </div>
    </div>
  );
};

export default FilterSideBar;