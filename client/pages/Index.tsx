import Header from "@/components/Header";

export default function Index() {
  const products = [
    {
      id: 1,
      name: "Royal Cardamom Bloom",
      price: 48,
      image: "https://cdn.builder.io/api/v1/image/assets%2F020fa3aed4364d7fa6ada044f8e6bc49%2F18b284b5a99c44568df89c755011cdff?format=webp&width=800&height=1200",
      description: "An aromatic blend featuring premium cardamom with warm spice notes"
    },
    {
      id: 2,
      name: "Masala Heritage Fusion",
      price: 48,
      image: "https://images.unsplash.com/photo-1580959375944-abd7e991f971?w=500&h=500&fit=crop",
      description: "A sophisticated mix honoring traditional spice heritage"
    },
    {
      id: 3,
      name: "Zesty Ginger Elixir",
      price: 48,
      image: "https://cdn.builder.io/api/v1/image/assets%2F020fa3aed4364d7fa6ada044f8e6bc49%2Fb8b24b3aae6043c7866ddfc62e37ba24?format=webp&width=800&height=1200",
      description: "Fresh ginger-forward blend with citrus undertones"
    }
  ];

  return (
    <div className="min-h-screen bg-amber-50">
      {/* Coming Soon Banner */}
      <div className="bg-amber-900 text-amber-50 py-3 px-4 text-center font-medium tracking-wider">
        <span className="inline-block">✨ Coming Soon ✨</span>
      </div>

      <Header />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-amber-900 mb-6 leading-tight">
            Discover Exquisite <span className="text-amber-600">Spice Collections</span>
          </h2>
          <p className="text-lg text-amber-800 max-w-2xl mx-auto leading-relaxed">
            Handcrafted premium spice blends that bring elegance and sophistication to every culinary creation
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-amber-100 h-64 sm:h-72">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent"></div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-amber-900 mb-2 group-hover:text-amber-700 transition-colors">
                  {product.name}
                </h3>
                <p className="text-amber-800 text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-amber-600">
                    ${product.price}
                  </span>
                  <button className="bg-amber-900 hover:bg-amber-800 text-amber-50 px-6 py-2 rounded transition-colors duration-300 font-medium">
                    Notify Me
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gradient-to-r from-amber-900 to-amber-800 text-amber-50 py-12 sm:py-16 mt-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold mb-4">Be the First to Know</h3>
          <p className="text-amber-100 mb-6">
            Join our exclusive list to receive early access and special offers
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded text-amber-900 placeholder-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-300"
            />
            <button className="bg-amber-600 hover:bg-amber-500 text-white px-8 py-3 rounded font-medium transition-colors duration-300">
              Notify Me
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
          <p>© 2024 Spice Luxe. Coming Soon. Premium Artisan Spice Blends.</p>
        </div>
      </footer>
    </div>
  );
}
