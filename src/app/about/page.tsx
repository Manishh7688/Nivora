import Image from "next/image";

export default function About() {
  return (
    <div className="bg-[#faf8f5]">
      <section className="relative py-24 bg-maroon text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="font-serif text-5xl md:text-6xl mb-4">About Us</h1>
          <p className="text-xl text-cream/90">Who We Are</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="font-serif text-3xl text-maroon mb-6">WHO WE ARE</h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-4">
              Based in Jaipur, India, NIVORA Hospitality Amenities specializes in crafting premium guest amenities for hotels, resorts, and spas. Blending refined formulations with bespoke packaging, we elevate everyday hospitality into memorable guest experiences.
            </p>
            <p className="text-lg leading-relaxed text-gray-700">
              From custom-printed dental and shaving kits to luxury bath essentials, we deliver consistency, hygiene, and tailored elegance.
            </p>
          </div>
          <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl">
            <Image src="/images/about.jpg" alt="About NIVORA" fill className="object-cover" />
          </div>
        </div>

        <div className="mb-16">
          <h2 className="font-serif text-3xl text-maroon mb-6 text-center">OUR CORE VALUES</h2>
          <p className="text-lg leading-relaxed text-gray-700 text-center max-w-3xl mx-auto">
            At NIVORA, every detail reflects our four core pillars: uncompromising quality, eco-friendly solutions, customizable branding, and lasting trust. From custom-printed dental and shaving kits to luxury bath essentials, we deliver consistency, hygiene, and tailored elegance.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
            {["Uncompromising Quality", "Eco-Friendly Solutions", "Customizable Branding", "Lasting Trust"].map((value, i) => (
              <div key={i} className="bg-white p-6 rounded-xl text-center shadow-md border border-gold/20">
                <div className="text-gold text-2xl mb-2">✦</div>
                <p className="font-medium">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-10 rounded-2xl shadow-lg border border-gold/20">
          <h2 className="font-serif text-3xl text-maroon mb-6 text-center">MAKING OUR CLIENTS HAPPIER</h2>
          <p className="text-lg leading-relaxed text-gray-700 text-center">
            Your guests’ comfort is our highest priority. We partner closely with hospitality leaders to provide reliable supply, custom logo packaging, and thoughtful amenity collections that strengthen your brand identity and delight every guest.
          </p>
        </div>
      </section>
    </div>
  );
}
