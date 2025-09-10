import { useState } from "react";

export interface AppliedFilters {
  selectedCategory: string;
  minPrice?: number;
  maxPrice?: number;
}

interface Props {
  categories: string[];
  onFilterChange: (filters: AppliedFilters) => void;
}

export default function ProductFilter({ categories, onFilterChange }: Props) {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");

  // ฟังก์ชันใช้ส่งค่าจาก input/event โดยตรง
  const updateFilters = (category: string, min: string, max: string) => {
    const minNum = min !== "" ? Number(min) : undefined;
    const maxNum = max !== "" ? Number(max) : undefined;

    // ตรวจสอบ min ≤ max ถ้ามีทั้งสอง
    if (minNum !== undefined && maxNum !== undefined && minNum > maxNum) {
      onFilterChange({
        selectedCategory: category === "All Categories" ? "" : category,
        minPrice: maxNum,
        maxPrice: minNum,
      });
    } else {
      onFilterChange({
        selectedCategory: category === "All Categories" ? "" : category,
        minPrice: minNum,
        maxPrice: maxNum,
      });
    }
  };

  return (
<div className="bg-white p-5 rounded-lg shadow-md mb-6">
  <h2 className="text-lg font-semibold mb-4">Filter Products</h2>

  <div className="flex flex-wrap gap-4 items-center">
    <select
      className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-300"
      value={selectedCategory}
      onChange={(e) => {
        const newCategory = e.target.value;
        setSelectedCategory(newCategory);
        updateFilters(newCategory, minPrice, maxPrice);
      }}
    >
      <option value="all">All Categories</option>
      {categories.map((c) => (
        <option key={c} value={c}>
          {c}
        </option>
      ))}
    </select>

    <input
      type="number"
      min={0}
      placeholder="Min Price"
      className="border border-gray-300 p-2 rounded-md w-32 focus:outline-none focus:ring-2 focus:ring-blue-300"
      value={minPrice}
      onChange={(e) => {
        const value = e.target.value;
        setMinPrice(value);
        updateFilters(selectedCategory, value, maxPrice);
      }}
    />

    <input
      type="number"
      min={0}
      placeholder="Max Price"
      className="border border-gray-300 p-2 rounded-md w-32 focus:outline-none focus:ring-2 focus:ring-blue-300"
      value={maxPrice}
      onChange={(e) => {
        const value = e.target.value;
        setMaxPrice(value);
        updateFilters(selectedCategory, minPrice, value);
      }}
    />
  </div>
</div>

  );
}
