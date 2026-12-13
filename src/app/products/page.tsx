import Image from "next/image";

const products = {
  toiletries: [
    { name: "Ilikam Shampoo", variants: "Black & Golden | 15ml, 20ml", desc: "Enriched with natural extracts, pH balanced, suitable for all hair types. Green Tea fragrance.", image: "/images/shampoo.png" },
    { name: "Ilikam Shower Gel", variants: "Black & Golden | 15ml, 20ml", desc: "Refreshing & rejuvenating, gentle on skin, rich lather. Ocean Breeze fragrance.", image: "/images/showergel.jpg" },
    { name: "Ilikam Moisturizer", variants: "Black & Golden | 15ml, 20ml", desc: "Deeply hydrates & nourishes, non-greasy formula. White Tea fragrance.", image: "/images/shampoo.png" },
    { name: "Ilikam Conditioner", variants: "Black & Golden | 15ml, 20ml", desc: "Nourishes & softens hair, reduces frizz, adds shine. Aloe Vera fragrance.", image: "/images/shampoo.png" },
    { name: "Hotel Soap", variants: "Butter Pouch & Box | 12g, 15g, 20g", desc: "Solid body soap with customizable branding and fragrances.", image: "/images/soap.jpg" },
    { name: "Mega Packs (5L Jars)", variants: "Shampoo, Conditioner, Moisturizer, Shower Gel", desc: "Bulk liquid amenities in 5L jars for high-volume properties. Fully customizable.", image: "/images/shampoo.png" },
  ],
  dry: [
    { name: "Anchor & Colgate Dental Kit", variants: "Butter Pouch & Paper Box", desc: "Toothpaste and soft-bristle toothbrush sealed in sleek packaging with single-color logo printing.", image: "/images/dental.png" },
    { name: "Medi Kit (Care Kit)", variants: "Essential first-aid kit", desc: "Thoughtfully packed emergency care kit for guest safety and peace of mind.", image: "/images/dry-amenities.jpg" },
    { name: "Laundry Bag", variants: "Durable drawstring", desc: "Spacious drawstring laundry bag for convenient and hygienic guest garment collection.", image: "/images/dry-amenities.jpg" },
    { name: "Sanitary/Disposal Bag", variants: "Hygienic & discreet", desc: "Clean, convenient waste solution for guest washrooms.", image: "/images/dry-amenities.jpg" },
    { name: "Garbage Bag", variants: "120 Micron", desc: "Heavy-duty 120-micron leak-resistant garbage bag for reliable daily hotel housekeeping.", image: "/images/dry-amenities.jpg" },
  ],
  fb: [
    { name: "Tea Bag", variants: "Individually packed", desc: "Convenient and refreshing tea experience.", image: "/images/fb-amenities.png" },
    { name: "Green Tea Bag", variants: "Soothing blend", desc: "Refreshing green tea bags for a soothing beverage experience.", image: "/images/fb-amenities.png" },
    { name: "Sugar Free Sachet", variants: "Health-conscious option", desc: "Sugar-free sweetener sachets for health-conscious hotel guests.", image: "/images/fb-amenities.png" },
    { name: "Milk Powder Sachet", variants: "For tea & coffee", desc: "Conveniently packed milk powder sachets, perfect for tea and coffee preparation.", image: "/images/fb-amenities.png" },
    { name: "Coffee Powder", variants: "Premium sachets", desc: "Premium coffee powder sachets delivering a rich and satisfying coffee experience.", image: "/images/fb-amenities.png" },
    { name: "White & Brown Sugar Sachets", variants: "Individual packs", desc: "Convenient sweetening options for tea and coffee service.", image: "/images/fb-amenities.png" },
    { name: "Paper Coaster", variants: "High-quality", desc: "High-quality paper coasters to keep surfaces clean and add a professional touch.", image: "/images/fb-amenities.png" },
  ],
  personal: [
    { name: "Wooden & Plastic Hair Comb", variants: "Pouch & Box Packing | 7 Inch", desc: "Natural wooden & premium plastic comb. Available custom branding.", image: "/images/personal-care.png" },
    { name: "Blue Razor Shaving Kit", variants: "Butter Pouch & Paper Box", desc: "Blue razor and shaving gel sachet with single-color logo printing.", image: "/images/shaving.png" },
    { name: "Slippers", variants: "Terry Towel 2mm & 4mm", desc: "Soft and comfortable terry towel slippers available in two thicknesses.", image: "/images/slippers.png" },
    { name: "Shower Cap", variants: "Convenient hygiene", desc: "Convenient shower caps for a comfortable and hygienic guest experience.", image: "/images/slippers.png" },
    { name: "DND Card", variants: "Do Not Disturb", desc: "Do Not Disturb card for guest privacy. Custom branding available.", image: "/images/personal-care.png" },
    { name: "Glass Cover", variants: "Thin paper cover", desc: "Thin paper cover for hygienic glass service.", image: "/images/personal-care.png" },
    { name: "Toilet Roll", variants: "70gm Virgin Paper", desc: "Premium virgin paper toilet rolls for everyday guest comfort.", image: "/images/personal-care.png" },
    { name: "WC Band", variants: "Hygiene seal", desc: "Hygiene seal bands for a clean and guest-ready washroom.", image: "/images/personal-care.png" },
    { name: "Sewing Kit & Shoe Shiner", variants: "Guest convenience", desc: "Compact sewing kit and shoe polishing sponge for guest convenience.", image: "/images/personal-care.png" },
  ],
};

function ProductGrid({ items, id }: { items: typeof products.toiletries; id: string }) {
  return (
    <div id={id} className="scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((p, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-gold/10">
            <div className="relative h-56">
              <Image src={p.image} alt={p.name} fill className="object-cover" />
            </div>
            <div className="p-5">
              <h3 className="font-serif text-xl text-maroon mb-1">{p.name}</h3>
              <p className="text-sm text-gold font-medium mb-2">{p.variants}</p>
              <p className="text-sm text-gray-600 mb-3">{p.desc}</p>
              <span className="inline-block text-xs bg-gold/20 text-maroon px-3 py-1 rounded-full">Available Custom Branding</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Products() {
  return (
    <div className="bg-[#faf8f5]">
      <section className="relative py-20 bg-maroon text-white text-center">
        <h1 className="font-serif text-5xl mb-4">Our Products</h1>
        <p className="text-xl text-cream/90">Premium Amenities for Every Guest Need</p>
        <p className="mt-4 text-sm">Single Color Logo Printing Available on All Products</p>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-16 space-y-20">
        <section>
          <h2 className="font-serif text-3xl text-maroon mb-2 border-b-2 border-gold inline-block pb-1">Toilet Products</h2>
          <p className="text-gray-600 mb-8 mt-2">Premium toiletries in Black & Golden variants with MOQ of 500 pcs. Round bottle with flip top cap.</p>
          <ProductGrid items={products.toiletries} id="toiletries" />
        </section>

        <section>
          <h2 className="font-serif text-3xl text-maroon mb-2 border-b-2 border-gold inline-block pb-1">Dry Amenities</h2>
          <p className="text-gray-600 mb-8 mt-2">Essential dry items for complete guest comfort and hotel operations.</p>
          <ProductGrid items={products.dry} id="dry" />
        </section>

        <section>
          <h2 className="font-serif text-3xl text-maroon mb-2 border-b-2 border-gold inline-block pb-1">Food & Beverage Amenities</h2>
          <p className="text-gray-600 mb-8 mt-2">Convenient sachets and accessories for in-room tea, coffee, and beverage service.</p>
          <ProductGrid items={products.fb} id="fb" />
        </section>

        <section>
          <h2 className="font-serif text-3xl text-maroon mb-2 border-b-2 border-gold inline-block pb-1">Personal Care Amenities</h2>
          <p className="text-gray-600 mb-8 mt-2">Thoughtful personal care items including combs, shaving kits, slippers, and washroom essentials.</p>
          <ProductGrid items={products.personal} id="personal" />
        </section>
      </div>
    </div>
  );
}
