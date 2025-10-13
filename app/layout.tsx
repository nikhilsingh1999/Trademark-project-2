import './globals.css';
import type { Metadata } from 'next';
// import { Inter, Poppins } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Urbanist } from 'next/font/google';


const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // choose the weights you need
});

// const inter = Inter({ subsets: ['latin'] });

// const poppins = Poppins({ 
//   subsets: ['latin'],
//   weight: ['300', '400', '500', '600', '700', '800'],
//   variable: '--font-poppins'
// });

export const metadata: Metadata = {
  title: 'Legal Dhara - India\'s Best Legal Tech Platform',
  description: 'Expert trademark registration, GST filing, company registration, and tax compliance services. India\'s most trusted legal-tech platform for startups and businesses.',
  keywords: 'trademark registration, GST filing, company registration, legal services India, IPR services, tax filing',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
       <head>
        <link rel="icon" href="assets/favicon.ico" /> {/* ✅ Add your favicon here */}
      </head>
      <body className={` ${urbanist.className}`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}