export interface ProductInfo {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  category: string;
  rating?: number;
}

interface Props {
  product: ProductInfo;
}

export default function ProductItem({ product }: Props) {
  return (
    <div className="border rounded-lg shadow-md hover:shadow-lg transition p-4 bg-white flex flex-col items-center">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-full h-40 object-contain mb-3"
      />
      <h3 className="font-semibold text-center">{product.name}</h3>
      <p className="text-sm text-gray-500">{product.category}</p>
      <p className="text-blue-600 font-bold">${product.price.toFixed(2)}</p>
      {product.rating && (
        <div className="text-yellow-500 text-sm">
          {"★".repeat(product.rating)}{"☆".repeat(5 - product.rating)}
        </div>
      )}
    </div>
  );
}
