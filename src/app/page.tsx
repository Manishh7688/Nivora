import Image from "next/image";
import Link from "next/link";

const features = [
  { icon: "💎", title: "Premium Quality", desc: "Refined formulations and materials that elevate every guest experience." },
  { icon: "🌿", title: "Eco-Friendly Solutions", desc: "Thoughtfully crafted products with sustainability in mind." },
  { icon: "🎨", title: "Customizable Packaging", desc: "Single-color logo printing and full custom branding available." },
  { icon: "🤝", title: "Trusted by Hotels & Resorts", desc: "Reliable supply partner for hospitality leaders across India." },
];

const categories = [
  { title: "Toilet Products", desc: "Shampoos, Shower Gels, Moisturizers, Conditioners, Soaps & Mega Packs", image: "/images/shampoo.png", href: "/products#toiletries" },
  { title: "Dry Amenities", desc: "Dental Kits, Medi Kits, Laundry Bags, Disposal Bags & Garbage Bags", image: "/images/dry-amenities.jpg", href: "/products#dry" },
  { title: "Food & Beverage", desc: "Tea, Coffee, Sugar Sachets, Milk Powder & Paper Coasters", image: "/images/fb-amenities.png", href: "/products#fb" },
  { title: "Personal Care", desc: "Combs, Shaving Kits, Slippers, Shower Caps, DND Cards & More", image: "/images/personal-care.png", href: "/products#personal" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="NIVORA Hospitality Amenities"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-white">
          <p className="text-gold text-lg font-medium mb-4 tracking-widest">ENHANCING GUEST EXPERIENCE</p>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
            NIVORA
          </h1>
          <h2 className="text-2xl md:text-4xl font-light mb-4">Hospitality Amenities</h2>
          <p className="text-xl md:text-2xl mb-8 text-cream/90 max-w-3xl mx-auto">
            Premium Guest Amenities for Hotels, Resorts & Spas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-gold text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gold/90 transition-all shadow-xl"
            >
              Explore Products
            </Link>
            <Link
              href="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-maroon transition-all"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-4xl text-center text-maroon mb-4">Why Choose NIVORA</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Blending refined formulations with bespoke packaging to elevate everyday hospitality into memorable guest experiences.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-cream/50 border border-gold/20 hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-serif text-4xl text-center text-maroon mb-4">Our Product Range</h2>
          <p className="text-center text-gray-600 mb-12">Complete solutions for every aspect of the guest experience</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat, i) => (
              <Link key={i} href={cat.href} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all">
                <div className="aspect-[16/10] relative">
                  <Image src={cat.image} alt={cat.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="font-serif text-2xl mb-1">{cat.title}</h3>
                  <p className="text-sm text-cream/90">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-maroon text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl mb-4">Ready to Elevate Your Guest Experience?</h2>
          <p className="text-lg mb-8 text-cream/90">
            Partner with NIVORA for premium quality, custom branding, and reliable supply. Single-color logo printing available on all products.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gold text-black px-10 py-4 rounded-full font-semibold text-lg hover:bg-gold/90 transition-all"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
}
