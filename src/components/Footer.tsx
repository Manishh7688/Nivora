import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-cream mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-serif font-bold text-gold mb-3">NIVORA</h3>
            <p className="text-sm text-cream/80 leading-relaxed max-w-md">
              Enhancing Guest Experience... Premium hospitality amenities crafted in Jaipur for hotels, resorts, and spas across India.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/products" className="hover:text-gold transition-colors">Products</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-cream/80">
              <li>📞 9784297082</li>
              <li>✉️ nivorahospitalityamenities@gmail.com</li>
              <li className="leading-relaxed">
                Sector 4, Chitrakoot,<br />
                Vaishali Nagar, Jaipur,<br />
                Rajasthan – 302021, India
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/20 mt-10 pt-6 text-center text-sm text-cream/60">
          © {new Date().getFullYear()} NIVORA Hospitality Amenities. All rights reserved. | Crafted with care in Jaipur.
        </div>
      </div>
    </footer>
  );
}
