"use client"

import { useState } from "react"
import Back from "../assets/Backimg.jpg"
import Image1 from "../assets/Image1.png"
import Image2 from "../assets/Image2.png"
import Image3 from "../assets/Image3.png"
import Image4 from "../assets/Image4.png"
import Image5 from "../assets/Image5.png"
import Image6 from "../assets/Image6.png"
import Image7 from "../assets/Image7.png"
import Image8 from "../assets/Image8.png"
import Image9 from "../assets/Image9.png"

// Mock product data
const allProducts = [
  {
    id: 1,
    name: "The Dandy chair",
    price: 250,
    category: "Furniture",
    designer: "Robert Smith",
    priceRange: "0-100",
    description:
      "A timeless design with premium materials and exceptional comfort. Perfect for any modern living space.",
  },
  {
    id: 2,
    name: "The Dandy chair",
    price: 250,
    category: "Furniture",
    designer: "Liam Gallagher",
    priceRange: "101-250",
    description: "Elegant craftsmanship meets contemporary style. This chair brings sophistication to your home.",
  },
  {
    id: 3,
    name: "The Dandy chair",
    price: 250,
    category: "Homeware",
    designer: "Biggie Smalls",
    priceRange: "101-250",
    description: "Handcrafted with attention to detail. A statement piece that combines form and function.",
  },
  {
    id: 4,
    name: "The Dandy chair",
    price: 250,
    category: "Furniture",
    designer: "Thom Yorke",
    priceRange: "101-250",
    description: "Minimalist design with maximum impact. Built to last with sustainable materials.",
  },
  {
    id: 5,
    name: "The Dandy chair",
    price: 250,
    category: "Sofa",
    designer: "Robert Smith",
    priceRange: "101-250",
    description: "Luxurious comfort for your living room. Premium upholstery and sturdy construction.",
  },
  {
    id: 6,
    name: "The Dandy chair",
    price: 250,
    category: "Homeware",
    designer: "Liam Gallagher",
    priceRange: "101-250",
    description: "Classic design reimagined for modern homes. Versatile and stylish.",
  },
  {
    id: 7,
    name: "The Dandy chair",
    price: 250,
    category: "Light fittings",
    designer: "Biggie Smalls",
    priceRange: "101-250",
    description: "Illuminate your space with style. Energy-efficient and beautifully designed.",
  },
  {
    id: 8,
    name: "The Dandy chair",
    price: 250,
    category: "Accessories",
    designer: "Thom Yorke",
    priceRange: "101-250",
    description: "The perfect finishing touch for any room. Quality craftsmanship in every detail.",
  },
  {
    id: 9,
    name: "The Dandy chair",
    price: 250,
    category: "Furniture",
    designer: "Robert Smith",
    priceRange: "101-250",
    description: "Timeless elegance meets modern comfort. A must-have for design enthusiasts.",
  },
  {
    id: 10,
    name: "The Dandy chair",
    price: 350,
    category: "Homeware",
    designer: "Liam Gallagher",
    priceRange: "250+",
    description: "Premium quality for discerning tastes. Exceptional design and durability.",
  },
  {
    id: 11,
    name: "The Dandy chair",
    price: 350,
    category: "Sofa",
    designer: "Biggie Smalls",
    priceRange: "250+",
    description: "Ultimate comfort and style. Transform your living space with this stunning piece.",
  },
  {
    id: 12,
    name: "The Dandy chair",
    price: 350,
    category: "Light fittings",
    designer: "Thom Yorke",
    priceRange: "250+",
    description: "Sophisticated lighting solution. Creates the perfect ambiance in any room.",
  },
]

const productImages = {
  1: Image1,
  2: Image2,
  3: Image3,
  4: Image4,
  5: Image5,
  6: Image6,
  7: Image7,
  8: Image8,
  9: Image9,
}

export default function ProductsPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [visibleProducts, setVisibleProducts] = useState(9)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedPriceRanges, setSelectedPriceRanges] = useState([])
  const [selectedDesigners, setSelectedDesigners] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(product.category)
    const priceMatch = selectedPriceRanges.length === 0 || selectedPriceRanges.includes(product.priceRange)
    const designerMatch = selectedDesigners.length === 0 || selectedDesigners.includes(product.designer)
    return categoryMatch && priceMatch && designerMatch
  })

  const displayedProducts = filteredProducts.slice(0, visibleProducts)

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category],
    )
  }

  const handlePriceChange = (range) => {
    setSelectedPriceRanges((prev) => (prev.includes(range) ? prev.filter((r) => r !== range) : [...prev, range]))
  }

  const handleDesignerChange = (designer) => {
    setSelectedDesigners((prev) => (prev.includes(designer) ? prev.filter((d) => d !== designer) : [...prev, designer]))
  }

  const loadMore = () => {
    setVisibleProducts((prev) => Math.min(prev + 3, filteredProducts.length))
  }

  if (selectedProduct) {
    return (
      <div className="min-h-screen bg-white">
        <header className="border-b border-gray-200">
          <div className="container mx-auto px-[46px] py-6">
            <button
              onClick={() => setSelectedProduct(null)}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to products
            </button>
          </div>
        </header>

        <div className="container mx-auto px-[46px] py-12">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <img
                src={productImages[selectedProduct.id] || productImages[1]}
                alt={selectedProduct.name}
                className="w-full rounded-lg shadow-lg"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h1 className="text-4xl font-normal text-gray-900 mb-4">{selectedProduct.name}</h1>
              <p className="text-3xl text-gray-900 mb-6">£{selectedProduct.price}</p>
              <p className="text-base text-gray-600 mb-4 leading-relaxed">{selectedProduct.description}</p>

              <div className="space-y-3 mb-8 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Designer:</span> {selectedProduct.designer}
                </p>
                <p>
                  <span className="font-medium">Category:</span> {selectedProduct.category}
                </p>
              </div>

              <div className="flex gap-4">
                <button className="px-8 py-3 bg-gray-900 text-white rounded-md hover:bg-gray-800 transition-colors">
                  Add to cart
                </button>
                <button className="px-8 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors">
                  Save to Wishlist
                </button>
              </div>
            </div>
          </div>

          {/* You might also like section */}
          <div>
            <h2 className="text-2xl font-normal text-gray-900 mb-8">You might also like</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {allProducts
                .filter((p) => p.id !== selectedProduct.id)
                .slice(0, 3)
                .map((product) => (
                  <div key={product.id} className="group cursor-pointer" onClick={() => setSelectedProduct(product)}>
                    <div className="aspect-square mb-4 overflow-hidden">
                      <img
                        src={productImages[product.id] || productImages[1]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h3 className="text-base font-normal text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-base text-gray-900">£{product.price}</p>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header
        className="border-b border-gray-200 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${Back})` }}
      >
        <div className="container mx-auto px-[46px] py-6 flex items-center justify-between">
          <h1 className="text-2xl font-normal text-gray-900">All products</h1>
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            {isSidebarOpen ? "Hide filters" : "Sort"}
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar Filter Panel */}
          <aside className={`${isSidebarOpen ? "block" : "hidden"} w-64 flex-shrink-0 space-y-8`}>
            {/* Product Type Filter */}
            <div>
              <h3 className="text-base font-normal mb-4 text-gray-900">Product type</h3>
              <div className="space-y-3">
                {["Furniture", "Homeware", "Sofa", "Light fittings", "Accessories"].map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={category}
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                      className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                    />
                    <label htmlFor={category} className="text-sm text-gray-700 cursor-pointer">
                      {category}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h3 className="text-base font-normal mb-4 text-gray-900">Price</h3>
              <div className="space-y-3">
                {[
                  { label: "0 - 100", value: "0-100" },
                  { label: "101 - 250", value: "101-250" },
                  { label: "250 +", value: "250+" },
                ].map((range) => (
                  <div key={range.value} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={range.value}
                      checked={selectedPriceRanges.includes(range.value)}
                      onChange={() => handlePriceChange(range.value)}
                      className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                    />
                    <label htmlFor={range.value} className="text-sm text-gray-700 cursor-pointer">
                      {range.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            {/* Designer Filter */}
            <div>
              <h3 className="text-base font-normal mb-4 text-gray-900">Designer</h3>
              <div className="space-y-3">
                {["Robert Smith", "Liam Gallagher", "Biggie Smalls", "Thom Yorke"].map((designer) => (
                  <div key={designer} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id={designer}
                      checked={selectedDesigners.includes(designer)}
                      onChange={() => handleDesignerChange(designer)}
                      className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                    />
                    <label htmlFor={designer} className="text-sm text-gray-700 cursor-pointer">
                      {designer}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedProducts.map((product) => (
                <div key={product.id} className="group cursor-pointer" onClick={() => setSelectedProduct(product)}>
                  <div className="aspect-square mb-4 overflow-hidden">
                    <img
                      src={productImages[product.id] || productImages[1]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-base font-normal text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-base text-gray-900">£{product.price}</p>
                </div>
              ))}
            </div>

            {visibleProducts < filteredProducts.length && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={loadMore}
                  className="px-8 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors text-base"
                >
                  See more
                </button>
              </div>
            )}

            {/* No products message */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">No products match your filters</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
