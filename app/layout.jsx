import './globals.css';
import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Fruits Hub - Fresh Fruits Marketplace',
  description: 'Discover the freshest fruits from around the world at Fruits Hub',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          {children}
          <Footer />
        </div>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}