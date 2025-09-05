import React from 'react';

export default function App() {
  /* 6 identical cards as in the image */
  const cards = Array.from({ length: 6 });

  return (
    <div className="min-h-screen w-full bg-white m-0 p-0" style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji', margin: 0, padding: 0 }}>
      {/* Top notice bar */}
      <div className="w-full bg-[#703102] text-white text-sm md:text-base py-2 text-center">
        ✨ Experience Premium Quality, Delivered Without Extra Cost - Enjoy Free Shipping on Orders Over ₹999! ✨
      </div>

      {/* Header */}
      <header className="w-full max-w-full mx-auto flex items-center justify-between py-2 px-2 sm:py-3 sm:px-4 md:py-4 md:px-6 lg:py-5 lg:px-8 xl:max-w-[1280px]">
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <img src="/f67a3e416ca8558d0792ad58230edcc2dbc3a0c5.png" alt="Dev Natural Oils" className="h-8 sm:h-10 md:h-12 lg:h-[64px] xl:h-[72px] w-auto" />
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-10 text-[#703102] font-medium text-xs lg:text-sm xl:text-base">
          <a href="#" className="text-[#703102] pb-1 border-b-2 border-[#703102] hover:opacity-80 transition-opacity whitespace-nowrap">Home</a>
          <a href="#" className="hover:opacity-80 transition-opacity whitespace-nowrap">About</a>
          <a href="#" className="hover:opacity-80 transition-opacity whitespace-nowrap">Products</a>
          <a href="#" className="hover:opacity-80 transition-opacity whitespace-nowrap">Podcast</a>
          <a href="#" className="hover:opacity-80 transition-opacity whitespace-nowrap">Testimonials</a>
          <a href="#" className="hover:opacity-80 transition-opacity whitespace-nowrap">Contact</a>
          <a href="#" className="hover:opacity-80 transition-opacity whitespace-nowrap">Blogs</a>
          <a href="#" className="hover:opacity-80 transition-opacity whitespace-nowrap">FAQs</a>
        </nav>

        {/* Mobile Menu Button and Action Buttons Container */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Mobile Menu Button */}
          <button className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full border border-[#E5E7EB] grid place-items-center text-[#703102] text-sm">
            ☰
          </button>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full border border-[#E5E7EB] grid place-items-center text-[#703102] hover:bg-gray-50 transition-colors text-sm">❤</button>
            <button className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full border border-[#E5E7EB] grid place-items-center text-[#703102] hover:bg-gray-50 transition-colors text-sm">🛒</button>
            <button className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full border border-[#E5E7EB] grid place-items-center text-[#703102] hover:bg-gray-50 transition-colors text-sm">👤</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative w-full max-w-full mx-auto px-2 sm:px-4 md:px-6 lg:px-8 pb-6 sm:pb-8 md:pb-12 lg:pb-16 xl:max-w-[1280px]">
        <div className="text-center mt-4 sm:mt-6 md:mt-8 lg:mt-12">
          <h1 className="mx-auto font-bold leading-tight text-[#703102] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl max-w-full px-2 sm:px-4 whitespace-nowrap">
            Discover Our Premium Oils
          </h1>
          <p className="mx-auto mt-3 sm:mt-4 md:mt-6 text-[#595959] text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl leading-relaxed max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-4xl px-2 sm:px-4">
            Explore our curated collection of pure, cold-pressed oils. Each one is a testament to tradition and a commitment to your health.
          </p>

          {/* Search bar */}
          <div className="mx-auto mt-4 sm:mt-6 md:mt-8 lg:mt-10 max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl px-2 sm:px-4">
            <div className="flex items-center gap-2 sm:gap-3 md:gap-4 border border-[#D1D5DB] bg-white shadow-sm rounded-full p-3 sm:p-4 md:p-5 lg:p-6">
              <span className="text-[#595959] text-lg sm:text-xl md:text-2xl flex-shrink-0">🔍</span>
              <input
                type="text"
                placeholder="Search Oils..."
                className="flex-1 outline-none text-[#595959] placeholder-[#9CA3AF] text-sm sm:text-base md:text-lg lg:text-xl"
              />
            </div>
          </div>

          {/* Section title + Sort control */}
          <div className="mx-auto mt-6 sm:mt-8 md:mt-10 max-w-full px-2 sm:px-4 md:px-6 lg:px-8 xl:max-w-[1280px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
            <h2 className="font-semibold text-[#111827] text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl leading-tight break-words">
              Discover All Premium Oils (8)
            </h2>
            <label className="flex items-center gap-2 flex-shrink-0 w-full sm:w-auto">
              <span className="sr-only">Sort by</span>
              <select className="border border-[#E5E7EB] rounded-md text-black text-xs sm:text-sm md:text-base px-2 py-1 sm:px-3 sm:py-2 min-w-[120px] sm:min-w-[140px] w-full sm:w-auto" defaultValue="featured">
                <option value="featured">Sort by: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">Newest</option>
              </select>
            </label>
          </div>

          <div className="mx-auto mt-4 sm:mt-6 max-w-full px-2 sm:px-4 md:px-6 lg:px-8 xl:max-w-[1280px]">
            <img
              src="/Frame 307.png"
              alt="Featured premium oil banner"
              className="w-full h-auto rounded-lg sm:rounded-xl border border-[#E5E7EB]"
            />
          </div>

          {/* Product cards grid */}
  <div className="mx-auto mt-6 sm:mt-8 w-full max-w-7xl px-2 sm:px-4 md:px-6 lg:px-8">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
    {cards.map((_, idx) => (
      <div
        key={idx}
        className="relative rounded-2xl bg-white overflow-hidden shadow-lg border border-gray-100 max-w-2xl mx-auto w-full"
      >
        {/* Always side by side layout */}
        <div className="flex items-stretch">
          {/* Image panel */}
          <div className="relative w-1/2 min-h-[340px] bg-yellow-100 flex items-center justify-center">
            <img
              src="/f9d3a955ac60e452f228242d8e0328674565b4ed.png"
              alt="Mustard oil"
              className="object-contain w-[100%] h-[100%]"
            />
            {/* bottom left dots */}
            <div className="absolute left-3 bottom-3 text-[12px] text-gray-400">⋯</div>
          </div>

          {/* Content panel */}
          <div className="w-1/2 px-4 py-5 flex flex-col text-start relative">
  {/* Wood pressed badge + Heart */}
<div className="absolute top-0 right-0 flex items-center bg-[#A0522D] text-white text-xs font-semibold rounded-tr-2xl rounded-bl-2xl px-3 py-1 shadow">
  <span>Wood pressed</span>
  <span className="mx-2 h-4 w-px bg-white/50"></span> {/* Divider */}
  <button className="text-white hover:text-red-500 hover:cursor-pointer ">
    <svg xmlns="http://www.w3.org/2000/svg" 
         fill="none" 
         viewBox="0 0 24 24" 
         stroke="currentColor" 
         strokeWidth={2} 
         className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 
           5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 
           2.09C13.09 3.81 14.76 3 16.5 3 
           19.58 3 22 5.42 22 8.5c0 3.78-3.4 
           6.86-8.55 11.18L12 21z" />
    </svg>
  </button>
</div>


  {/* Product title */}
  <h3 className="text-gray-800 font-semibold text-lg mb-2 mt-10">
    Mustard Oil
  </h3>

  {/* Rating */}
  <div className="flex items-center gap-2 mb-3">
    <div className="flex text-yellow-400 text-base">
      <span>★★★★</span>
      <span className="text-gray-300">★</span>
    </div>
    <span className="text-gray-500 text-sm">(4.0)</span>
  </div>

  {/* Description */}
  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
    Pure cold-pressed mustard oil with natural pungency and authentic...
  </p>

  {/* Price section */}
  <div className="flex items-center gap-3 mb-5">
    <span className="text-gray-900 font-bold text-xl">₹120</span>
    <span className="text-sm line-through text-gray-400">₹140</span>
    <span className="text-xs text-white bg-green-600 rounded px-2 py-0.5 font-medium">
      14% OFF
    </span>
  </div>

  {/* Available sizes */}
  <div className="mb-6">
    <div className="text-sm text-gray-500 mb-2 font-medium">
      Available sizes:
    </div>
    <div className="flex flex-wrap gap-2">
      {["500ml", "1L", "2L", "+ 2 more"].map((size, i) => (
        <span
          key={size}
          className={`px-3 py-1.5 border rounded-md text-sm cursor-pointer transition-colors ${
            size === "1L"
              ? "bg-[#8B4513] text-white border-[#8B4513]"
              : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
          }`}
        >
          {size}
        </span>
      ))}
    </div>
  </div>

  {/* Action buttons */}
  <div className="mt-auto flex flex-col gap-3">
    <button className="w-full h-11 rounded-lg bg-[#8B4513] text-white text-sm font-semibold hover:bg-[#6B3410] transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      🛒 Add to Cart
    </button>
    <button className="w-full h-11 rounded-lg border-2 border-[#8B4513] text-[#8B4513] text-sm font-semibold bg-white hover:bg-[#8B4513]/5 transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      ⚡ Buy Now
    </button>
  </div>
</div>

        </div>
      </div>
    ))}
  </div>
</div>

        </div>
      </section>

      {/* Combo Offers */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Combo Offers</h2>
            <p className="text-lg text-gray-600">Perfectly paired cold-pressed oils for your kitchen and wellness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {[
              { 
                img: '/145b438b00d71db1546a3aaa04677b8ca2885441.png', 
                title: 'Groundnut + Mustard Oil Combo (1kg each)',
                rating: 4.0,
                price: 200,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/6e9e8a34f3ae3cfe71bf5d2b27b1ecb8d9f7f2ae.png', 
                title: 'Groundnut + Sunflower Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/fbba433f9e8e63dc2c1907ad0a82cc3fb4506d7b.png', 
                title: 'Groundnut + Coconut Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-200 max-w-sm w-full">
                {/* Product Image */}
                <div className="relative h-80 bg-gradient-to-br from-orange-50 to-orange-100">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight">
                    {item.title}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {'★★★★☆'}
                    </div>
                    <span className="text-sm text-gray-500">({item.rating})</span>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-bold text-gray-900">₹ {item.price}</span>
                    <span className="text-lg text-gray-400 line-through">₹{item.originalPrice}</span>
                    <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}
                    </span>
                  </div>
                  
                  {/* Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-amber-800 hover:bg-amber-900 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer  ">
                      🛒 Add to Cart
                    </button>
                    <button className="w-full border-2 border-amber-800 text-amber-800 hover:bg-amber-50 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      ⚡ Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
     
                    {/*line*/}

       <section className="relative w-full max-w-[1280px] mx-auto px-4 md:px-8 pb-16">
        <div className="text-center mt-8 md:mt-12">                   
            <div className="mx-auto mt-6 max-w-[1280px] px-0">
            <img
              src="/Frame_308.png"
              alt="Featured premium oil banner"
              className="w-full h-auto rounded-xl border border-[#E5E7EB]"
            />
          </div>

          {/* Product cards grid */}
         <div className="mx-auto mt-6 sm:mt-8 w-full max-w-7xl px-2 sm:px-4 md:px-6 lg:px-8">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
    {cards.map((_, idx) => (
      <div
        key={idx}
        className="relative rounded-2xl bg-white overflow-hidden shadow-lg border border-gray-100 max-w-2xl mx-auto w-full"
      >
        {/* Always side by side layout */}
        <div className="flex items-stretch">
          {/* Image panel */}
          <div className="relative w-1/2 min-h-[340px] bg-yellow-100 flex items-center justify-center">
            <img
              src="/f9d3a955ac60e452f228242d8e0328674565b4ed.png"
              alt="Mustard oil"
              className="object-contain w-[100%] h-[100%]"
            />
            {/* bottom left dots */}
            <div className="absolute left-3 bottom-3 text-[12px] text-gray-400">⋯</div>
          </div>

          {/* Content panel */}
          <div className="w-1/2 px-4 py-5 flex flex-col text-start relative">
  {/* Wood pressed badge + Heart */}
<div className="absolute top-0 right-0 flex items-center bg-[#A0522D] text-white text-xs font-semibold rounded-tr-2xl rounded-bl-2xl px-3 py-1 shadow">
  <span>Wood pressed</span>
  <span className="mx-2 h-4 w-px bg-white/50"></span> {/* Divider */}
  <button className="text-white hover:text-red-500 hover:cursor-pointer ">
    <svg xmlns="http://www.w3.org/2000/svg" 
         fill="none" 
         viewBox="0 0 24 24" 
         stroke="currentColor" 
         strokeWidth={2} 
         className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 
           5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 
           2.09C13.09 3.81 14.76 3 16.5 3 
           19.58 3 22 5.42 22 8.5c0 3.78-3.4 
           6.86-8.55 11.18L12 21z" />
    </svg>
  </button>
</div>


  {/* Product title */}
  <h3 className="text-gray-800 font-semibold text-lg mb-2 mt-10">
    Mustard Oil
  </h3>

  {/* Rating */}
  <div className="flex items-center gap-2 mb-3">
    <div className="flex text-yellow-400 text-base">
      <span>★★★★</span>
      <span className="text-gray-300">★</span>
    </div>
    <span className="text-gray-500 text-sm">(4.0)</span>
  </div>

  {/* Description */}
  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
    Pure cold-pressed mustard oil with natural pungency and authentic...
  </p>

  {/* Price section */}
  <div className="flex items-center gap-3 mb-5">
    <span className="text-gray-900 font-bold text-xl">₹120</span>
    <span className="text-sm line-through text-gray-400">₹140</span>
    <span className="text-xs text-white bg-green-600 rounded px-2 py-0.5 font-medium">
      14% OFF
    </span>
  </div>

  {/* Available sizes */}
  <div className="mb-6">
    <div className="text-sm text-gray-500 mb-2 font-medium">
      Available sizes:
    </div>
    <div className="flex flex-wrap gap-2">
      {["500ml", "1L", "2L", "+ 2 more"].map((size, i) => (
        <span
          key={size}
          className={`px-3 py-1.5 border rounded-md text-sm cursor-pointer transition-colors ${
            size === "1L"
              ? "bg-[#8B4513] text-white border-[#8B4513]"
              : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
          }`}
        >
          {size}
        </span>
      ))}
    </div>
  </div>

  {/* Action buttons */}
  <div className="mt-auto flex flex-col gap-3">
    <button className="w-full h-11 rounded-lg bg-[#8B4513] text-white text-sm font-semibold hover:bg-[#6B3410] transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      🛒 Add to Cart
    </button>
    <button className="w-full h-11 rounded-lg border-2 border-[#8B4513] text-[#8B4513] text-sm font-semibold bg-white hover:bg-[#8B4513]/5 transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      ⚡ Buy Now
    </button>
  </div>
</div>

        </div>
      </div>
    ))}
  </div>
</div>
        </div>
      </section>
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Combo Offers</h2>
            <p className="text-lg text-gray-600">Perfectly paired cold-pressed oils for your kitchen and wellness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {[
              { 
                img: '/145b438b00d71db1546a3aaa04677b8ca2885441.png', 
                title: 'Groundnut + Mustard Oil Combo (1kg each)',
                rating: 4.0,
                price: 200,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/6e9e8a34f3ae3cfe71bf5d2b27b1ecb8d9f7f2ae.png', 
                title: 'Groundnut + Sunflower Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/fbba433f9e8e63dc2c1907ad0a82cc3fb4506d7b.png', 
                title: 'Groundnut + Coconut Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-200 max-w-sm w-full">
                {/* Product Image */}
                <div className="relative h-80 bg-gradient-to-br from-orange-50 to-orange-100">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight">
                    {item.title}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {'★★★★☆'}
                    </div>
                    <span className="text-sm text-gray-500">({item.rating})</span>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-bold text-gray-900">₹ {item.price}</span>
                    <span className="text-lg text-gray-400 line-through">₹{item.originalPrice}</span>
                    <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}
                    </span>
                  </div>
                  
                  {/* Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-amber-800 hover:bg-amber-900 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      🛒 Add to Cart
                    </button>
                    <button className="w-full border-2 border-amber-800 text-amber-800 hover:bg-amber-50 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      ⚡ Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*sunflower oil*/}

      <section className="relative w-full max-w-[1280px] mx-auto px-4 md:px-8 pb-16">
        <div className="text-center mt-8 md:mt-12">                   
            <div className="mx-auto mt-6 max-w-[1280px] px-0">
            <img
              src="/Frame_309.png"
              alt="Featured premium oil banner"
              className="w-full h-auto rounded-xl border border-[#E5E7EB]"
            />
          </div>

          {/* Product cards grid */}
          <div className="mx-auto mt-6 sm:mt-8 w-full max-w-7xl px-2 sm:px-4 md:px-6 lg:px-8">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
    {cards.map((_, idx) => (
      <div
        key={idx}
        className="relative rounded-2xl bg-white overflow-hidden shadow-lg border border-gray-100 max-w-2xl mx-auto w-full"
      >
        {/* Always side by side layout */}
        <div className="flex items-stretch">
          {/* Image panel */}
          <div className="relative w-1/2 min-h-[340px] bg-yellow-100 flex items-center justify-center">
            <img
              src="/f9d3a955ac60e452f228242d8e0328674565b4ed.png"
              alt="Mustard oil"
              className="object-contain w-[100%] h-[100%]"
            />
            {/* bottom left dots */}
            <div className="absolute left-3 bottom-3 text-[12px] text-gray-400">⋯</div>
          </div>

          {/* Content panel */}
          <div className="w-1/2 px-4 py-5 flex flex-col text-start relative">
  {/* Wood pressed badge + Heart */}
<div className="absolute top-0 right-0 flex items-center bg-[#A0522D] text-white text-xs font-semibold rounded-tr-2xl rounded-bl-2xl px-3 py-1 shadow">
  <span>Wood pressed</span>
  <span className="mx-2 h-4 w-px bg-white/50"></span> {/* Divider */}
  <button className="text-white hover:text-red-500 hover:cursor-pointer ">
    <svg xmlns="http://www.w3.org/2000/svg" 
         fill="none" 
         viewBox="0 0 24 24" 
         stroke="currentColor" 
         strokeWidth={2} 
         className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 
           5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 
           2.09C13.09 3.81 14.76 3 16.5 3 
           19.58 3 22 5.42 22 8.5c0 3.78-3.4 
           6.86-8.55 11.18L12 21z" />
    </svg>
  </button>
</div>


  {/* Product title */}
  <h3 className="text-gray-800 font-semibold text-lg mb-2 mt-10">
    Mustard Oil
  </h3>

  {/* Rating */}
  <div className="flex items-center gap-2 mb-3">
    <div className="flex text-yellow-400 text-base">
      <span>★★★★</span>
      <span className="text-gray-300">★</span>
    </div>
    <span className="text-gray-500 text-sm">(4.0)</span>
  </div>

  {/* Description */}
  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
    Pure cold-pressed mustard oil with natural pungency and authentic...
  </p>

  {/* Price section */}
  <div className="flex items-center gap-3 mb-5">
    <span className="text-gray-900 font-bold text-xl">₹120</span>
    <span className="text-sm line-through text-gray-400">₹140</span>
    <span className="text-xs text-white bg-green-600 rounded px-2 py-0.5 font-medium">
      14% OFF
    </span>
  </div>

  {/* Available sizes */}
  <div className="mb-6">
    <div className="text-sm text-gray-500 mb-2 font-medium">
      Available sizes:
    </div>
    <div className="flex flex-wrap gap-2">
      {["500ml", "1L", "2L", "+ 2 more"].map((size, i) => (
        <span
          key={size}
          className={`px-3 py-1.5 border rounded-md text-sm cursor-pointer transition-colors ${
            size === "1L"
              ? "bg-[#8B4513] text-white border-[#8B4513]"
              : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
          }`}
        >
          {size}
        </span>
      ))}
    </div>
  </div>

  {/* Action buttons */}
  <div className="mt-auto flex flex-col gap-3">
    <button className="w-full h-11 rounded-lg bg-[#8B4513] text-white text-sm font-semibold hover:bg-[#6B3410] transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      🛒 Add to Cart
    </button>
    <button className="w-full h-11 rounded-lg border-2 border-[#8B4513] text-[#8B4513] text-sm font-semibold bg-white hover:bg-[#8B4513]/5 transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      ⚡ Buy Now
    </button>
  </div>
</div>

        </div>
      </div>
    ))}
  </div>
</div>
        </div>
      </section>
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Combo Offers</h2>
            <p className="text-lg text-gray-600">Perfectly paired cold-pressed oils for your kitchen and wellness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {[
              { 
                img: '/145b438b00d71db1546a3aaa04677b8ca2885441.png', 
                title: 'Groundnut + Mustard Oil Combo (1kg each)',
                rating: 4.0,
                price: 200,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/6e9e8a34f3ae3cfe71bf5d2b27b1ecb8d9f7f2ae.png', 
                title: 'Groundnut + Sunflower Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/fbba433f9e8e63dc2c1907ad0a82cc3fb4506d7b.png', 
                title: 'Groundnut + Coconut Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-200 max-w-sm w-full">
                {/* Product Image */}
                <div className="relative h-80 bg-gradient-to-br from-orange-50 to-orange-100">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight">
                    {item.title}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {'★★★★☆'}
                    </div>
                    <span className="text-sm text-gray-500">({item.rating})</span>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-bold text-gray-900">₹ {item.price}</span>
                    <span className="text-lg text-gray-400 line-through">₹{item.originalPrice}</span>
                    <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}
                    </span>
                  </div>
                  
                  {/* Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-amber-800 hover:bg-amber-900 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      🛒 Add to Cart
                    </button>
                    <button className="w-full border-2 border-amber-800 text-amber-800 hover:bg-amber-50 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      ⚡ Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


       {/*coconut oil*/}

       <section className="relative w-full max-w-[1280px] mx-auto px-4 md:px-8 pb-16">
        <div className="text-center mt-8 md:mt-12">                   
            <div className="mx-auto mt-6 max-w-[1280px] px-0">
            <img
              src="/Frame_311.png"
              alt="Featured premium oil banner"
              className="w-full h-auto rounded-xl border border-[#E5E7EB]"
            />
          </div>

          {/* Product cards grid */}
         <div className="mx-auto mt-6 sm:mt-8 w-full max-w-7xl px-2 sm:px-4 md:px-6 lg:px-8">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
    {cards.map((_, idx) => (
      <div
        key={idx}
        className="relative rounded-2xl bg-white overflow-hidden shadow-lg border border-gray-100 max-w-2xl mx-auto w-full"
      >
        {/* Always side by side layout */}
        <div className="flex items-stretch">
          {/* Image panel */}
          <div className="relative w-1/2 min-h-[340px] bg-yellow-100 flex items-center justify-center">
            <img
              src="/f9d3a955ac60e452f228242d8e0328674565b4ed.png"
              alt="Mustard oil"
              className="object-contain w-[100%] h-[100%]"
            />
            {/* bottom left dots */}
            <div className="absolute left-3 bottom-3 text-[12px] text-gray-400">⋯</div>
          </div>

          {/* Content panel */}
          <div className="w-1/2 px-4 py-5 flex flex-col text-start relative">
  {/* Wood pressed badge + Heart */}
<div className="absolute top-0 right-0 flex items-center bg-[#A0522D] text-white text-xs font-semibold rounded-tr-2xl rounded-bl-2xl px-3 py-1 shadow">
  <span>Wood pressed</span>
  <span className="mx-2 h-4 w-px bg-white/50"></span> {/* Divider */}
  <button className="text-white hover:text-red-500 hover:cursor-pointer ">
    <svg xmlns="http://www.w3.org/2000/svg" 
         fill="none" 
         viewBox="0 0 24 24" 
         stroke="currentColor" 
         strokeWidth={2} 
         className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 
           5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 
           2.09C13.09 3.81 14.76 3 16.5 3 
           19.58 3 22 5.42 22 8.5c0 3.78-3.4 
           6.86-8.55 11.18L12 21z" />
    </svg>
  </button>
</div>


  {/* Product title */}
  <h3 className="text-gray-800 font-semibold text-lg mb-2 mt-10">
    Mustard Oil
  </h3>

  {/* Rating */}
  <div className="flex items-center gap-2 mb-3">
    <div className="flex text-yellow-400 text-base">
      <span>★★★★</span>
      <span className="text-gray-300">★</span>
    </div>
    <span className="text-gray-500 text-sm">(4.0)</span>
  </div>

  {/* Description */}
  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
    Pure cold-pressed mustard oil with natural pungency and authentic...
  </p>

  {/* Price section */}
  <div className="flex items-center gap-3 mb-5">
    <span className="text-gray-900 font-bold text-xl">₹120</span>
    <span className="text-sm line-through text-gray-400">₹140</span>
    <span className="text-xs text-white bg-green-600 rounded px-2 py-0.5 font-medium">
      14% OFF
    </span>
  </div>

  {/* Available sizes */}
  <div className="mb-6">
    <div className="text-sm text-gray-500 mb-2 font-medium">
      Available sizes:
    </div>
    <div className="flex flex-wrap gap-2">
      {["500ml", "1L", "2L", "+ 2 more"].map((size, i) => (
        <span
          key={size}
          className={`px-3 py-1.5 border rounded-md text-sm cursor-pointer transition-colors ${
            size === "1L"
              ? "bg-[#8B4513] text-white border-[#8B4513]"
              : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
          }`}
        >
          {size}
        </span>
      ))}
    </div>
  </div>

  {/* Action buttons */}
  <div className="mt-auto flex flex-col gap-3">
    <button className="w-full h-11 rounded-lg bg-[#8B4513] text-white text-sm font-semibold hover:bg-[#6B3410] transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      🛒 Add to Cart
    </button>
    <button className="w-full h-11 rounded-lg border-2 border-[#8B4513] text-[#8B4513] text-sm font-semibold bg-white hover:bg-[#8B4513]/5 transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      ⚡ Buy Now
    </button>
  </div>
</div>

        </div>
      </div>
    ))}
  </div>
</div>
        </div>
      </section>
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Combo Offers</h2>
            <p className="text-lg text-gray-600">Perfectly paired cold-pressed oils for your kitchen and wellness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {[
              { 
                img: '/145b438b00d71db1546a3aaa04677b8ca2885441.png', 
                title: 'Groundnut + Mustard Oil Combo (1kg each)',
                rating: 4.0,
                price: 200,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/6e9e8a34f3ae3cfe71bf5d2b27b1ecb8d9f7f2ae.png', 
                title: 'Groundnut + Sunflower Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/fbba433f9e8e63dc2c1907ad0a82cc3fb4506d7b.png', 
                title: 'Groundnut + Coconut Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-200 max-w-sm w-full">
                {/* Product Image */}
                <div className="relative h-80 bg-gradient-to-br from-orange-50 to-orange-100">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight">
                    {item.title}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {'★★★★☆'}
                    </div>
                    <span className="text-sm text-gray-500">({item.rating})</span>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-bold text-gray-900">₹ {item.price}</span>
                    <span className="text-lg text-gray-400 line-through">₹{item.originalPrice}</span>
                    <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}
                    </span>
                  </div>
                  
                  {/* Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-amber-800 hover:bg-amber-900 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      🛒 Add to Cart
                    </button>
                    <button className="w-full border-2 border-amber-800 text-amber-800 hover:bg-amber-50 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      ⚡ Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

           {/* seasme */}
            <section className="relative w-full max-w-[1280px] mx-auto px-4 md:px-8 pb-16">
        <div className="text-center mt-8 md:mt-12">                   
            <div className="mx-auto mt-6 max-w-[1280px] px-0">
            <img
              src="/Frame_312.png"
              alt="Featured premium oil banner"
              className="w-full h-auto rounded-xl border border-[#E5E7EB]"
            />
          </div>

          {/* Product cards grid */}
          <div className="mx-auto mt-6 sm:mt-8 w-full max-w-7xl px-2 sm:px-4 md:px-6 lg:px-8">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
    {cards.map((_, idx) => (
      <div
        key={idx}
        className="relative rounded-2xl bg-white overflow-hidden shadow-lg border border-gray-100 max-w-2xl mx-auto w-full"
      >
        {/* Always side by side layout */}
        <div className="flex items-stretch">
          {/* Image panel */}
          <div className="relative w-1/2 min-h-[340px] bg-yellow-100 flex items-center justify-center">
            <img
              src="/f9d3a955ac60e452f228242d8e0328674565b4ed.png"
              alt="Mustard oil"
              className="object-contain w-[100%] h-[100%]"
            />
            {/* bottom left dots */}
            <div className="absolute left-3 bottom-3 text-[12px] text-gray-400">⋯</div>
          </div>

          {/* Content panel */}
          <div className="w-1/2 px-4 py-5 flex flex-col text-start relative">
  {/* Wood pressed badge + Heart */}
<div className="absolute top-0 right-0 flex items-center bg-[#A0522D] text-white text-xs font-semibold rounded-tr-2xl rounded-bl-2xl px-3 py-1 shadow">
  <span>Wood pressed</span>
  <span className="mx-2 h-4 w-px bg-white/50"></span> {/* Divider */}
  <button className="text-white hover:text-red-500 hover:cursor-pointer ">
    <svg xmlns="http://www.w3.org/2000/svg" 
         fill="none" 
         viewBox="0 0 24 24" 
         stroke="currentColor" 
         strokeWidth={2} 
         className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 
           5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 
           2.09C13.09 3.81 14.76 3 16.5 3 
           19.58 3 22 5.42 22 8.5c0 3.78-3.4 
           6.86-8.55 11.18L12 21z" />
    </svg>
  </button>
</div>


  {/* Product title */}
  <h3 className="text-gray-800 font-semibold text-lg mb-2 mt-10">
    Mustard Oil
  </h3>

  {/* Rating */}
  <div className="flex items-center gap-2 mb-3">
    <div className="flex text-yellow-400 text-base">
      <span>★★★★</span>
      <span className="text-gray-300">★</span>
    </div>
    <span className="text-gray-500 text-sm">(4.0)</span>
  </div>

  {/* Description */}
  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
    Pure cold-pressed mustard oil with natural pungency and authentic...
  </p>

  {/* Price section */}
  <div className="flex items-center gap-3 mb-5">
    <span className="text-gray-900 font-bold text-xl">₹120</span>
    <span className="text-sm line-through text-gray-400">₹140</span>
    <span className="text-xs text-white bg-green-600 rounded px-2 py-0.5 font-medium">
      14% OFF
    </span>
  </div>

  {/* Available sizes */}
  <div className="mb-6">
    <div className="text-sm text-gray-500 mb-2 font-medium">
      Available sizes:
    </div>
    <div className="flex flex-wrap gap-2">
      {["500ml", "1L", "2L", "+ 2 more"].map((size, i) => (
        <span
          key={size}
          className={`px-3 py-1.5 border rounded-md text-sm cursor-pointer transition-colors ${
            size === "1L"
              ? "bg-[#8B4513] text-white border-[#8B4513]"
              : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
          }`}
        >
          {size}
        </span>
      ))}
    </div>
  </div>

  {/* Action buttons */}
  <div className="mt-auto flex flex-col gap-3">
    <button className="w-full h-11 rounded-lg bg-[#8B4513] text-white text-sm font-semibold hover:bg-[#6B3410] transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      🛒 Add to Cart
    </button>
    <button className="w-full h-11 rounded-lg border-2 border-[#8B4513] text-[#8B4513] text-sm font-semibold bg-white hover:bg-[#8B4513]/5 transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      ⚡ Buy Now
    </button>
  </div>
</div>

        </div>
      </div>
    ))}
  </div>
</div>
        </div>
            </section>
            <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Combo Offers</h2>
            <p className="text-lg text-gray-600">Perfectly paired cold-pressed oils for your kitchen and wellness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {[
              { 
                img: '/145b438b00d71db1546a3aaa04677b8ca2885441.png', 
                title: 'Groundnut + Mustard Oil Combo (1kg each)',
                rating: 4.0,
                price: 200,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/6e9e8a34f3ae3cfe71bf5d2b27b1ecb8d9f7f2ae.png', 
                title: 'Groundnut + Sunflower Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/fbba433f9e8e63dc2c1907ad0a82cc3fb4506d7b.png', 
                title: 'Groundnut + Coconut Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-200 max-w-sm w-full">
                {/* Product Image */}
                <div className="relative h-80 bg-gradient-to-br from-orange-50 to-orange-100">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight">
                    {item.title}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {'★★★★☆'}
                    </div>
                    <span className="text-sm text-gray-500">({item.rating})</span>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-bold text-gray-900">₹ {item.price}</span>
                    <span className="text-lg text-gray-400 line-through">₹{item.originalPrice}</span>
                    <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}
                    </span>
                  </div>
                  
                  {/* Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-amber-800 hover:bg-amber-900 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      🛒 Add to Cart
                    </button>
                    <button className="w-full border-2 border-amber-800 text-amber-800 hover:bg-amber-50 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer ">
                      ⚡ Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
            </section>


             {/*seasme black oil */}
              <section className="relative w-full max-w-[1280px] mx-auto px-4 md:px-8 pb-16">
        <div className="text-center mt-8 md:mt-12">                   
            <div className="mx-auto mt-6 max-w-[1280px] px-0">
            <img
              src="/Frame_313.png"
              alt="Featured premium oil banner"
              className="w-full h-auto rounded-xl border border-[#E5E7EB]"
            />
          </div>

          {/* Product cards grid */}
         <div className="mx-auto mt-6 sm:mt-8 w-full max-w-7xl px-2 sm:px-4 md:px-6 lg:px-8">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6">
    {cards.map((_, idx) => (
      <div
        key={idx}
        className="relative rounded-2xl bg-white overflow-hidden shadow-lg border border-gray-100 max-w-2xl mx-auto w-full"
      >
        {/* Always side by side layout */}
        <div className="flex items-stretch">
          {/* Image panel */}
          <div className="relative w-1/2 min-h-[340px] bg-yellow-100 flex items-center justify-center">
            <img
              src="/f9d3a955ac60e452f228242d8e0328674565b4ed.png"
              alt="Mustard oil"
              className="object-contain w-[100%] h-[100%]"
            />
            {/* bottom left dots */}
            <div className="absolute left-3 bottom-3 text-[12px] text-gray-400">⋯</div>
          </div>

          {/* Content panel */}
          <div className="w-1/2 px-4 py-5 flex flex-col text-start relative">
  {/* Wood pressed badge + Heart */}
<div className="absolute top-0 right-0 flex items-center bg-[#A0522D] text-white text-xs font-semibold rounded-tr-2xl rounded-bl-2xl px-3 py-1 shadow">
  <span>Wood pressed</span>
  <span className="mx-2 h-4 w-px bg-white/50"></span> {/* Divider */}
  <button className="text-white hover:text-red-500 hover:cursor-pointer ">
    <svg xmlns="http://www.w3.org/2000/svg" 
         fill="none" 
         viewBox="0 0 24 24" 
         stroke="currentColor" 
         strokeWidth={2} 
         className="w-4 h-4">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 
           5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 
           2.09C13.09 3.81 14.76 3 16.5 3 
           19.58 3 22 5.42 22 8.5c0 3.78-3.4 
           6.86-8.55 11.18L12 21z" />
    </svg>
  </button>
</div>


  {/* Product title */}
  <h3 className="text-gray-800 font-semibold text-lg mb-2 mt-10">
    Mustard Oil
  </h3>

  {/* Rating */}
  <div className="flex items-center gap-2 mb-3">
    <div className="flex text-yellow-400 text-base">
      <span>★★★★</span>
      <span className="text-gray-300">★</span>
    </div>
    <span className="text-gray-500 text-sm">(4.0)</span>
  </div>

  {/* Description */}
  <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
    Pure cold-pressed mustard oil with natural pungency and authentic...
  </p>

  {/* Price section */}
  <div className="flex items-center gap-3 mb-5">
    <span className="text-gray-900 font-bold text-xl">₹120</span>
    <span className="text-sm line-through text-gray-400">₹140</span>
    <span className="text-xs text-white bg-green-600 rounded px-2 py-0.5 font-medium">
      14% OFF
    </span>
  </div>

  {/* Available sizes */}
  <div className="mb-6">
    <div className="text-sm text-gray-500 mb-2 font-medium">
      Available sizes:
    </div>
    <div className="flex flex-wrap gap-2">
      {["500ml", "1L", "2L", "+ 2 more"].map((size, i) => (
        <span
          key={size}
          className={`px-3 py-1.5 border rounded-md text-sm cursor-pointer transition-colors ${
            size === "1L"
              ? "bg-[#8B4513] text-white border-[#8B4513]"
              : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
          }`}
        >
          {size}
        </span>
      ))}
    </div>
  </div>

  {/* Action buttons */}
  <div className="mt-auto flex flex-col gap-3">
    <button className="w-full h-11 rounded-lg bg-[#8B4513] text-white text-sm font-semibold hover:bg-[#6B3410] transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      🛒 Add to Cart
    </button>
    <button className="w-full h-11 rounded-lg border-2 border-[#8B4513] text-[#8B4513] text-sm font-semibold bg-white hover:bg-[#8B4513]/5 transition-colors flex items-center justify-center gap-2 hover:cursor-pointer">
      ⚡ Buy Now
    </button>
  </div>
</div>

        </div>
      </div>
    ))}
  </div>
</div>
        </div>
              </section>
              <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Combo Offers</h2>
            <p className="text-lg text-gray-600">Perfectly paired cold-pressed oils for your kitchen and wellness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {[
              { 
                img: '/145b438b00d71db1546a3aaa04677b8ca2885441.png', 
                title: 'Groundnut + Mustard Oil Combo (1kg each)',
                rating: 4.0,
                price: 200,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/6e9e8a34f3ae3cfe71bf5d2b27b1ecb8d9f7f2ae.png', 
                title: 'Groundnut + Sunflower Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
              { 
                img: '/fbba433f9e8e63dc2c1907ad0a82cc3fb4506d7b.png', 
                title: 'Groundnut + Coconut Oil Combo (1kg each)',
                rating: 4.0,
                price: 120,
                originalPrice: 140,
                discount: '14% OFF'
              },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-orange-200 max-w-sm w-full">
                {/* Product Image */}
                <div className="relative h-80 bg-gradient-to-br from-orange-50 to-orange-100">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {/* Product Details */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-tight">
                    {item.title}
                  </h3>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex text-yellow-400">
                      {'★★★★☆'}
                    </div>
                    <span className="text-sm text-gray-500">({item.rating})</span>
                  </div>
                  
                  {/* Price */}
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-2xl font-bold text-gray-900">₹ {item.price}</span>
                    <span className="text-lg text-gray-400 line-through">₹{item.originalPrice}</span>
                    <span className="bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded">
                      {item.discount}
                    </span>
                  </div>
                  
                  {/* Buttons */}
                  <div className="space-y-3">
                    <button className="w-full bg-amber-800 hover:bg-amber-900 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer">
                      🛒 Add to Cart
                    </button>
                    <button className="w-full border-2 border-amber-800 text-amber-800 hover:bg-amber-50 font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 hover:cursor-pointer">
                      ⚡ Buy Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
              </section>
              {/*before footer */}
   <section 
  className="relative mx-auto w-full max-w-full min-h-[200px] sm:min-h-[250px] md:min-h-[300px] lg:min-h-[350px] xl:min-h-[400px] 2xl:min-h-[450px] 2xl:max-w-[1920px] no-gap"
  style={{ 
    margin: 0, 
    padding: 0, 
    display: 'block',
    backgroundImage: 'url(/Frame_314.png)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }}
>
  {/* Text Overlay */}
  <div className="relative flex items-center h-full px-3 sm:px-6 md:px-8 lg:px-10 xl:pl-16">
  <div className="max-w-full sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-[900px] space-y-4 sm:space-y-5 md:space-y-6">

    {/* Heading */}
    <h2 className="text-base sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl font-serif font-semibold text-[#6B4226] leading-snug sm:leading-relaxed drop-shadow break-words">
      "Where Taste Meets Tradition –<br className="hidden sm:block" />
      <span className="sm:hidden"><br /></span>
      Pressed Oils for a Healthier Life"
    </h2>

    {/* Subheading + Paragraph */}
    <div className="space-y-2 sm:space-y-3">
      <h3 className="text-xs sm:text-sm md:text-lg lg:text-xl font-semibold text-green-900 leading-snug break-words">
        CRAFTED WITH TRADITION, DELIVERED WITH CARE
      </h3>
      <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base lg:text-lg text-gray-700 leading-relaxed break-words">
        Discover the wholesome goodness of traditionally pressed oils,
        right from nature to your kitchen. Our oils are extracted using
        age-old methods that preserve the natural aroma, flavor, and nutrients
        of the seeds. Free from chemicals, preservatives, and additives,
        each bottle guarantees 100% purity and authenticity.
      </p>
    </div>

    {/* Tags */}
    <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 mt-4 sm:mt-6">
      <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-white border border-gray-400 rounded-md text-xs sm:text-sm md:text-sm font-medium text-gray-800 shadow-sm whitespace-nowrap">
        100% Natural
      </span>
      <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-white border border-gray-400 rounded-md text-xs sm:text-sm md:text-sm font-medium text-gray-800 shadow-sm whitespace-nowrap">
        No Preservative
      </span>
      <span className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-white border border-gray-400 rounded-md text-xs sm:text-sm md:text-sm font-medium text-gray-800 shadow-sm whitespace-nowrap">
        Unrefined Oil
      </span>
    </div>
  </div>
</div>


</section>
        {/* Small gap between sections */}
        <div className="w-full bg-white h-4 sm:h-6 md:h-8"></div>
        {/* Footer */}
        <footer className="w-full bg-amber-900 text-white" style={{ margin: 0, padding: 0, display: 'block' }}>
        <div className="max-w-full sm:max-w-6xl lg:max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">🌿</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">Dev Natural Oils</h3>
                  <p className="text-xs text-orange-200">Pure • Natural • Premium</p>
                </div>
              </div>
              <p className="text-xs text-orange-100 leading-relaxed mb-3">
                We are committed to providing the finest quality cold-pressed and wood-pressed oils, preserving traditional methods while ensuring premium nutrition and authentic flavors.
              </p>
              <div className="flex gap-2">
                <a href="#" className="text-orange-200 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="text-orange-200 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#" className="text-orange-200 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                </a>
                <a href="#" className="text-orange-200 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-base font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-1">
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Home</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">All Products</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Cold & Wood Pressed Oils</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">About Us</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Blog</a></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h4 className="text-base font-semibold mb-3">Customer Service</h4>
              <ul className="space-y-1">
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Contact Us</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">FAQ</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Shipping Info</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Return Policy</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Track Order</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Bulk Order</a></li>
              </ul>
            </div>

            {/* Policies */}
            <div>
              <h4 className="text-base font-semibold mb-3">Policies</h4>
              <ul className="space-y-1">
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Privacy Policy</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Return Policy</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Shipping Policy</a></li>
                <li><a href="#" className="text-orange-100 hover:text-white transition-colors text-xs">Terms of Service</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-base font-semibold mb-3">Contact Info</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <span className="text-orange-200 mt-0.5 text-xs">📞</span>
                  <div>
                    <p className="text-white font-medium text-xs">+91 9876543210</p>
                    <p className="text-xs text-orange-100">Mon-Sat, 9am-7pm</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-200 mt-0.5 text-xs">✉️</span>
                  <div>
                    <p className="text-white font-medium text-xs">info@devnaturaloils.com</p>
                    <p className="text-xs text-orange-100">We reply within 24hrs</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-orange-200 mt-0.5 text-xs">📍</span>
                  <div>
                    <p className="text-white font-medium text-xs">123 Oil Mill Street</p>
                    <p className="text-xs text-orange-100">Mumbai, Maharashtra 400001</p>
                  </div>
                </div>
                {/* Map */}
                <div className="mt-2">
                  <img 
                    src="/Frame_315.png" 
                    alt="Location Map" 
                    className="w-full h-16 object-cover rounded border border-orange-700"
                  />
                  <button className="text-xs text-orange-200 hover:text-white transition-colors mt-1">
                    View larger map
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-orange-800">
          <div className="max-w-7xl mx-auto px-6 py-2">
            <p className="text-center text-xs text-orange-200">
              © 2024 Dev Natural Oils. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* End content after Combo Offers - removed as requested */}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Re-usable card component                                          */
/* ---------------------------------------------------------------- */
function Card({ index }) {
  const bgColor = index % 2 === 0 ? 'bg-yellow-200' : 'bg-emerald-200';

  return (
    <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl">
      {/* Flex container */}
      <div className="flex">
        {/* Left image panel 50% */}
        <div
          className={`relative w-1/2 min-h-[340px] ${bgColor} flex items-center justify-center`}
        >
          <img
            src="/f9d3a955ac60e452f228242d8e0328674565b4ed.png"
            alt="Mustard oil"
            className="h-[85%] w-[65%] object-contain"
          />
          {/* three-dot indicator */}
          <span className="absolute bottom-2 left-2 text-xs text-gray-400">
            ⋯
          </span>
        </div>

        {/* Right content panel 50% */}
        <div className="flex w-1/2 flex-col p-6">
          {/* top-right badge */}
          <div className="flex justify-end">
            <div className="flex h-[30px] w-[152px] items-center justify-between rounded-tr-[18.83px] rounded-bl-[18.83px] bg-[#AE5D01] px-4 text-white">
              <span className="text-xs font-semibold">Wood pressed</span>
              <span className="h-4 w-px bg-white/60" />
              <span className="text-white">♡</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="mt-3 text-lg font-semibold text-gray-900">
            Mustard Oil
          </h3>

          {/* Rating */}
          <div className="mt-1 flex items-center gap-1 text-sm">
            <span className="text-amber-500">★★★★★</span>
            <span className="text-xs text-gray-500">(4.0)</span>
          </div>

          {/* Description */}
          <p className="mt-2 text-sm text-gray-600 line-clamp-3">
            Pure cold-pressed mustard oil with natural pungency and authentic
            flavor.
          </p>

          {/* Price */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-lg font-semibold text-gray-900">₹ 120</span>
            <span className="text-sm text-gray-400 line-through">₹ 140</span>
            <span className="rounded bg-green-600 px-1.5 py-0.5 text-xs text-white">
              14% OFF
            </span>
          </div>

          {/* Sizes */}
          <div className="mt-3">
            <span className="text-xs text-gray-500">Available sizes:</span>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {['500ml', '1L', '2L', '+ 2 more'].map((s) => (
                <span
                  key={s}
                  className="rounded border border-gray-300 bg-white px-2 py-1 text-xs text-gray-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-auto flex flex-col gap-2 pt-4">
            <button className="h-11 rounded-md bg-[#703102] text-sm font-medium text-white transition hover:bg-[#5a2802]">
              Add to Cart
            </button>
            <button className="h-11 rounded-md border border-[#703102] bg-white text-sm font-medium text-[#703102] transition hover:bg-[#703102]/5">
              Buy Now
        </button>
          </div>
        </div>
      </div>
    </div>
  );
}
