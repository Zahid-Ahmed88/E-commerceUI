import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import type { Product } from '../types/product';

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const resp = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await resp.json();
        setProduct(data);
      } catch (err) {
        setError('Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  return (
    <div className="bg-gray-100 min-h-screen container mx-auto p-6">
      {loading && <p>Loading product...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {product && (
        <div className="flex flex-col overflow-hidden rounded-lg border border-green-200 bg-white lg:flex-row">
          <div className="lg:w-1/2">
            <img
              className="h-96 w-full object-cover"
              src={product.thumbnail}
              alt={product.title}
            />
          </div>
          <div className="p-6 lg:w-1/2">
            <h2 className="mb-4 text-3xl font-bold text-gray-800">{product.title}</h2>
            <p className="mb-2 text-sm text-gray-500">Category: {product.category}</p>
            <p className="mb-6 text-gray-700">{product.description}</p>
            <p className="mb-6 text-2xl font-semibold text-gray-800">${product.price}</p>
            <button
              className="w-full rounded bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
