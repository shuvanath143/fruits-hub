import Image from 'next/image';
import Link from 'next/link';

export default function ItemCard({ item }) {
  return (
    <div className="card group hover:scale-105 transition-transform duration-200">
      <div className="relative mb-4">
        <Image
          src={item.image}
          alt={item.name}
          width={400}
          height={250}
          className="w-full h-48 object-cover rounded-lg"
        />
        {item.instock ? (
          <span className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            In Stock
          </span>
        ) : (
          <span className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Out of Stock
          </span>
        )}
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
            {item.name}
          </h3>
          <p className="text-sm text-gray-500 uppercase tracking-wide">
            {item.category}
          </p>
        </div>
        
        <p className="text-gray-600 line-clamp-2">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-primary-600">
              ${item.price}
            </span>
            <span className="text-gray-500 ml-1">
              /{item.unit}
            </span>
          </div>
          
          <Link
            href={`/items/${item._id}`}
            className="btn-primary text-sm"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}