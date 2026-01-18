import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Make this page dynamic to avoid static generation issues
export const dynamic = 'force-dynamic';

async function getItem(id) {
  try {
    // Always use relative URL in production deployment
    const apiUrl = '/api';
    
    const res = await fetch(`${apiUrl}/items/${id}`, {
      cache: "no-store"
    });
    
    if (!res.ok) {
      return null;
    }
    
    return res.json();
  } catch (error) {
    console.error('Error fetching item:', error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const item = await getItem(params.id);
  
  if (!item) {
    return {
      title: 'Fruit Not Found - Fruits Hub',
      description: 'The requested fruit could not be found.',
    };
  }

  return {
    title: `${item.name} - Fruits Hub`,
    description: item.description,
  };
}

export default async function ItemDetailPage({ params }) {
  const item = await getItem(params.id);

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav className="flex mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-4">
          <li>
            <Link href="/" className="text-gray-500 hover:text-primary-600">
              Home
            </Link>
          </li>
          <li>
            <span className="text-gray-400">/</span>
          </li>
          <li>
            <Link href="/items" className="text-gray-500 hover:text-primary-600">
              Fruits
            </Link>
          </li>
          <li>
            <span className="text-gray-400">/</span>
          </li>
          <li>
            <span className="text-gray-900 font-medium">{item.name}</span>
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="relative">
            <Image
              src={item.image}
              alt={item.name}
              width={600}
              height={400}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            {item.inStock ? (
              <span className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                In Stock
              </span>
            ) : (
              <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                Out of Stock
              </span>
            )}
          </div>
        </div>

        {/* Product Info Section */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-gray-500 uppercase tracking-wide mb-2">
              {item.category}
            </p>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {item.name}
            </h1>
            <div className="flex items-baseline space-x-2 mb-4">
              <span className="text-3xl font-bold text-primary-600">
                ${item.price}
              </span>
              <span className="text-gray-500">
                per {item.unit}
              </span>
            </div>
          </div>

          <div className="prose prose-gray max-w-none">
            <p className="text-lg text-gray-600 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Origin */}
          {item.origin && (
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-900">Origin:</span>
              <span className="text-sm text-gray-600">{item.origin}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              className={`btn-primary flex-1 ${!item.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={!item.inStock}
            >
              {item.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <Link href="/items" className="btn-secondary flex-1 text-center">
              Back to Fruits
            </Link>
          </div>

          {/* Storage Instructions */}
          {item.storageInstructions && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-medium text-blue-900 mb-2">
                Storage Instructions
              </h3>
              <p className="text-sm text-blue-700">
                {item.storageInstructions}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Additional Information */}
      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Nutritional Information */}
        {item.nutritionalInfo && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Nutritional Information
            </h3>
            <div className="space-y-3">
              {Object.entries(item.nutritionalInfo).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-gray-600 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="font-medium text-gray-900">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Health Benefits */}
        {item.benefits && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Health Benefits
            </h3>
            <ul className="space-y-2">
              {item.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-primary-500 mr-2">✓</span>
                  <span className="text-gray-600">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
          You Might Also Like
        </h3>
        <div className="text-center">
          <Link href="/items" className="btn-primary">
            Browse More Fruits
          </Link>
        </div>
      </div>
    </div>
  );
}