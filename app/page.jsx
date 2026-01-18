import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Fruits Hub - Fresh Fruits Marketplace',
  description: 'Discover the world\'s freshest fruits, handpicked and delivered straight to your doorstep. Quality guaranteed, taste unmatched.',
};

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-50 to-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                Fresh Fruits
                <span className="text-primary-600"> Delivered</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Discover the world's freshest fruits, handpicked and delivered straight to your doorstep. 
                Quality guaranteed, taste unmatched.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/items" className="btn-primary text-center">
                  Browse Fruits
                </Link>
                <Link href="#features" className="btn-secondary text-center">
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative">
              <Image
                src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Fresh fruits basket"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Fruits Hub?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're committed to bringing you the highest quality fruits with unmatched freshness and flavor.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Farm Fresh</h3>
              <p className="text-gray-600">
                Sourced directly from certified organic farms for maximum freshness and nutrition.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Same-day delivery available in most areas. Your fruits arrive fresh and ready to enjoy.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✅</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">
                100% satisfaction guarantee. If you're not happy, we'll make it right.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Fruit farm"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                About Fruits Hub
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2020, Fruits Hub has been connecting fruit lovers with the world's finest produce. 
                We work directly with farmers and growers to ensure every piece of fruit meets our high standards.
              </p>
              <p className="text-lg text-gray-600 mb-8">
                Our mission is simple: make fresh, healthy, and delicious fruits accessible to everyone, 
                while supporting sustainable farming practices and fair trade.
              </p>
              <Link href="/items" className="btn-primary">
                Explore Our Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Popular Fruits
            </h2>
            <p className="text-xl text-gray-600">
              Discover our customers' favorite picks
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <Image
                src="https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Fresh apples"
                width={300}
                height={200}
                className="rounded-lg mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Premium Apples</h3>
              <p className="text-gray-600 mb-4">Crisp, sweet, and perfectly ripe apples from Washington orchards.</p>
              <span className="text-primary-600 font-bold text-lg">$4.99/lb</span>
            </div>
            
            <div className="card text-center">
              <Image
                src="https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Fresh bananas"
                width={300}
                height={200}
                className="rounded-lg mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Organic Bananas</h3>
              <p className="text-gray-600 mb-4">Naturally sweet bananas, perfect for smoothies and snacking.</p>
              <span className="text-primary-600 font-bold text-lg">$2.99/bunch</span>
            </div>
            
            <div className="card text-center">
              <Image
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Fresh strawberries"
                width={300}
                height={200}
                className="rounded-lg mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Sweet Strawberries</h3>
              <p className="text-gray-600 mb-4">Juicy, red strawberries bursting with natural sweetness.</p>
              <span className="text-primary-600 font-bold text-lg">$6.99/pint</span>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/items" className="btn-primary">
              View All Fruits
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Getting fresh fruits delivered is easier than ever
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Browse</h3>
              <p className="text-gray-600">
                Explore our wide selection of fresh fruits from around the world.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Select</h3>
              <p className="text-gray-600">
                Choose your favorite fruits and add them to your cart.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Order</h3>
              <p className="text-gray-600">
                Complete your order with our secure checkout process.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold mb-2">Enjoy</h3>
              <p className="text-gray-600">
                Receive your fresh fruits and enjoy the natural goodness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Don't just take our word for it
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "The freshest fruits I've ever ordered online! The apples were crisp and the strawberries were incredibly sweet. Will definitely order again!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold">Sarah Johnson</p>
                  <p className="text-sm text-gray-500">Verified Customer</p>
                </div>
              </div>
            </div>
            
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Amazing quality and fast delivery! The packaging kept everything fresh during transport. Fruits Hub has become my go-to for healthy snacking."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold">Mike Chen</p>
                  <p className="text-sm text-gray-500">Verified Customer</p>
                </div>
              </div>
            </div>
            
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
              <p className="text-gray-600 mb-4">
                "Love the variety and quality! As a busy mom, having fresh fruits delivered saves me so much time. The kids love the organic options too."
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-300 rounded-full mr-3"></div>
                <div>
                  <p className="font-semibold">Emily Rodriguez</p>
                  <p className="text-sm text-gray-500">Verified Customer</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Taste the Difference?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Fruits Hub for their daily dose of fresh, healthy fruits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/items" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
              Start Shopping
            </Link>
            <Link href="/login" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200">
              Join Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}