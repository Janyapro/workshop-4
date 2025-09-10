import { useState } from "react";
import type { AppliedFilters } from "./components/product-filter";
import ProductFilter from "./components/product-filter";
import ProductItem, { type ProductInfo } from "./components/product-item";

const allProducts: ProductInfo[] = [
  {
    id: "p1",
    name: "Laptop Pro 15",
    imageUrl: "https://media-cdn.bnn.in.th/513697/asus-notebook-tuf-gaming-fa808uh-s9008w-gray-a-01-square_medium.jpg",
    price: 1200,
    category: "Electronics",
    rating: 5,
  },
  {
    id: "p2",
    name: "Coffee Maker Deluxe",
    imageUrl: "https://tse1.mm.bing.net/th/id/OIP.sueUzftoySRPm_b3MK6OBwHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3",
    price: 80,
    category: "Home Appliances",
    rating: 4,
  },
  {
    id: "p3",
    name: "Running Shoes X",
    imageUrl: "https://tse3.mm.bing.net/th/id/OIP.ii9ORPIQnKS4dz2_xnkmNwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
    price: 120,
    category: "Fashion",
    rating: 4,
  },
  {
    id: "p4",
    name: "Smartphone Z",
    imageUrl: "https://cdn1.smartprix.com/rx-iVyp4t2Vm-w1200-h1200/Vyp4t2Vm.jpg",
    price: 700,
    category: "Electronics",
    rating: 3,
  },
  {
    id: "p5",
    name: "Desk Lamp Modern",
    imageUrl: "https://tse3.mm.bing.net/th/id/OIP.HcfEk2p91fIJM8uiLEzHYAHaHa?w=1000&h=1000&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: 45,
    category: "Home Appliances",
    rating: 4,
  },
  {
    id: "p6",
    name: "T-Shirt Classic",
    imageUrl: "https://th.bing.com/th?id=OIF.dehNK5EBRm6HOOmOMP%2bQsg&rs=1&pid=ImgDetMain&o=7&rm=3",
    price: 25,
    category: "Fashion",
    rating: 2,
  },
];

export default function ProductList() {
  const [filters, setFilters] = useState<AppliedFilters>({ selectedCategory: "" });

  const categories = Array.from(new Set(allProducts.map((p) => p.category)));

  const filteredProducts = allProducts.filter((p) => {
    // Category
    if (filters.selectedCategory && p.category !== filters.selectedCategory) return false;

    // Min Price
    if (typeof filters.minPrice === "number" && !isNaN(filters.minPrice) && p.price < filters.minPrice)
      return false;

    // Max Price
    if (typeof filters.maxPrice === "number" && !isNaN(filters.maxPrice) && p.price > filters.maxPrice)
      return false;

    return true;
  });

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6">Product Listing</h1>
      <ProductFilter categories={categories} onFilterChange={setFilters} />

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <ProductItem key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-10">
          No products found matching your criteria.
        </p>
      )}
    </div>
  );
}
