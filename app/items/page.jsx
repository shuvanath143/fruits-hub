import Link from 'next/link';
import ItemCard from '../../components/ItemCard';

export const metadata = {
  title: 'Fresh Fruits Collection - Fruits Hub',
  description: 'Browse our handpicked selection of the world\'s finest fruits, delivered fresh to your doorstep.',
};

// Make this page dynamic to avoid static generation issues
export const dynamic = 'force-dynamic';

async function getItems() {
  try {
    // Always use relative URL in production deployment
    const apiUrl = '/api';
    
    const res = await fetch(`${apiUrl}/items`, {
      cache: "no-store"
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch items: ${res.status}`);
    }
    
    return res.json();
  } catch (error) {
    console.error('Error fetching items:', error);
    return [];
  }
}

export default async function ItemsPage() {
  const items = await getItems();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Fresh Fruits Collection
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Discover our handpicked selection of the world's finest fruits, 
          delivered fresh to your doorstep.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🍎</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No fruits available</h3>
          <p className="text-gray-600 mb-6">
            We're restocking our inventory. Please check back soon!
          </p>
          <Link href="/add-item" className="btn-primary">
            Add New Fruit
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <ItemCard key={item._id} item={item} />
          ))}
        </div>
      )}

      <div className="text-center mt-12">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">
            Can't find what you're looking for?
          </h3>
          <p className="text-gray-600 mb-6">
            We're always adding new fruits to our collection. 
            Contact us to request specific fruits or varieties.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/add-item" className="btn-primary">
              Add New Fruit
            </Link>
            <Link href="/" className="btn-secondary">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}