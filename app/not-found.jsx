import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found - Fruits Hub',
  description: 'The page you\'re looking for could not be found. Return to our fresh fruit marketplace.',
};

export default function NotFound() {
  return (
    <div className="flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <div className="text-8xl mb-8">🍎</div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Oops! Page Not Found
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
          The fruit you're looking for seems to have been picked already. 
          Let's get you back to our fresh selection.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary">
            Go Home
          </Link>
          <Link href="/items" className="btn-secondary">
            Browse Fruits
          </Link>
        </div>
      </div>
    </div>
  );
}