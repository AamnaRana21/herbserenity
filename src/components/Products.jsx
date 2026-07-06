const products = [
  { 
    name: "Bootanic Boost Rosemary Hair Oil", 
    desc: "Stops hair fall, makes hair soft, boosts hair growth, and strengthens hair", 
    price: "Rs. 600", 
    size: "100ml",
    image: "/oil.png"
  },
  { 
    name: "FrizzFix Serum", 
    desc: "Controls frizz and makes hair soft, smooth, and shiny", 
    price: "Rs. 550", 
    size: "60ml",
    image: "/serum.png"
  },
  { 
    name: "Repunzel Hairgrowth Toner", 
    desc: "Speeds up hair growth and strengthens hair", 
    price: "Rs. 450", 
    size: "150ml",
    image: "/toner.png"
  },
]

export default function Products() {
  return (
    <section id="products" className="py-16 px-6 bg-green-50">
      <h3 className="text-2xl font-bold text-green-900 mb-8 text-center">Our Products</h3>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {products.map((p, i) => (
          <div key={i} className="bg-white rounded-xl shadow p-6 text-center">
            <img src={p.image} alt={p.name} className="w-full h-56 object-contain rounded-lg mb-4 bg-gray-50" />
            <h4 className="font-semibold text-green-800 text-lg">{p.name}</h4>
            <p className="text-gray-600 text-sm my-2">{p.desc}</p>
            <p className="text-gray-500 text-xs mb-2">{p.size}</p>
            <p className="font-bold text-green-900 mb-4">{p.price}</p>
            <a 
              href="https://instagram.com/herbserenity_" 
              target="_blank"
              className="inline-block bg-pink-600 text-white text-sm px-4 py-2 rounded-full hover:bg-pink-700"
            >
              Order via Instagram
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}