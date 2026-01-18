'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function AddItemPage() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    unit: 'kg',
    image: '',
    category: '',
    origin: '',
    instock: true,
  });
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Always use relative URL in production deployment
      const apiUrl = '/api';
      
      const response = await fetch(`${apiUrl}/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
        }),
      });

      if (response.ok) {
        toast.success('Fruit added successfully!');
        router.push('/items');
      } else {
        const error = await response.json();
        toast.error(error.message || 'Failed to add fruit');
      }
    } catch (error) {
      console.error('Error adding item:', error);
      toast.error('Failed to add fruit. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Add New Fruit
          </h1>
          <p className="text-gray-600">
            Share a delicious fruit with the Fruits Hub community
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Fruit Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="input-field"
              placeholder="e.g., Premium Apples"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={4}
              className="input-field resize-none"
              placeholder="Describe the fruit, its taste, quality, and any special features..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Price and Unit */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
                Price ($) *
              </label>
              <input
                type="number"
                id="price"
                name="price"
                required
                min="0"
                step="0.01"
                className="input-field"
                placeholder="0.00"
                value={formData.price}
                onChange={handleChange}
              />
            </div>
            
            <div>
              <label htmlFor="unit" className="block text-sm font-medium text-gray-700 mb-2">
                Unit *
              </label>
              <select
                id="unit"
                name="unit"
                required
                className="input-field"
                value={formData.unit}
                onChange={handleChange}
              >
                <option value="lb">per lb</option>
                <option value="kg">per kg</option>
                <option value="each">each</option>
                <option value="bunch">per bunch</option>
                <option value="pint">per pint</option>
                <option value="quart">per quart</option>
                <option value="box">per box</option>
              </select>
            </div>
          </div>

          {/* Category and Origin */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                id="category"
                name="category"
                required
                className="input-field"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">Select a category</option>
                <option value="Apples">Apples</option>
                <option value="Berries">Berries</option>
                <option value="Citrus">Citrus</option>
                <option value="Tropical">Tropical</option>
                <option value="Stone Fruits">Stone Fruits</option>
                <option value="Grapes">Grapes</option>
                <option value="Melons">Melons</option>
                <option value="Exotic">Exotic</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="origin" className="block text-sm font-medium text-gray-700 mb-2">
                Origin
              </label>
              <input
                type="text"
                id="origin"
                name="origin"
                className="input-field"
                placeholder="e.g., Washington, USA"
                value={formData.origin}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
              Image URL *
            </label>
            <input
              type="url"
              id="image"
              name="image"
              required
              className="input-field"
              placeholder="https://example.com/fruit-image.jpg"
              value={formData.image}
              onChange={handleChange}
            />
            <p className="text-sm text-gray-500 mt-1">
              Provide a high-quality image URL for your fruit
            </p>
          </div>

          {/* In Stock */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="instock"
              name="instock"
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              checked={formData.instock}
              onChange={handleChange}
            />
            <label htmlFor="instock" className="ml-2 block text-sm text-gray-700">
              Currently in stock
            </label>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Adding Fruit...' : 'Add Fruit'}
            </button>
            
            <button
              type="button"
              onClick={() => router.push('/items')}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </form>

        {/* Preview */}
        {formData.name && formData.image && (
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Preview</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-start space-x-4">
                <img
                  src={formData.image}
                  alt={formData.name}
                  className="w-20 h-20 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/80x80?text=No+Image';
                  }}
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{formData.name}</h4>
                  <p className="text-sm text-gray-500">{formData.category}</p>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                    {formData.description}
                  </p>
                  <p className="text-lg font-bold text-primary-600 mt-2">
                    ${formData.price} /{formData.unit}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}