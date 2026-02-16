export default function Home() {
  return (
    <main className="bg-[#e8e3dc] min-h-screen p-6 space-y-16">

      {/* Navbar */}
      <nav className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Ram Furniture</h1>
        <ul className="flex gap-6 text-sm">
          <li>Home</li>
          <li>About</li>
          <li>Categories</li>
          <li>Gallery</li>
          <li>CTA</li>
          <li>Contact</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-8 items-center">
        <div className="bg-[#cdb8a4] h-[300px] rounded-lg shadow-md"></div>
        <div className="space-y-6">
          <div className="bg-[#87aeb5] h-[120px] rounded-lg shadow-md"></div>
          <div className="bg-[#87aeb5] h-[120px] rounded-lg shadow-md"></div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-[#d8cfc5] h-[350px] flex items-center justify-center rounded-lg shadow-md">
        <div className="bg-[#cdb8a4] h-[200px] w-[200px] flex items-center justify-center text-white font-semibold">
          About Us
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="font-semibold mb-4">CATEGORIES</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[1,2,3,4,5].map((item) => (
            <div
              key={item}
              className="bg-[#cdb8a4] h-[150px] rounded-md shadow"
            ></div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section>
        <h2 className="font-semibold mb-4">Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4].map((item) => (
            <div
              key={item}
              className="bg-[#cdb8a4] h-[150px] rounded-md shadow"
            ></div>
          ))}
        </div>
      </section>

      {/* Custom Design CTA */}
      <section className="bg-[#d8cfc5] p-8 rounded-lg shadow-md text-center space-y-6">
        <div className="bg-[#cdb8a4] h-[150px] w-full rounded-md"></div>
        <button className="bg-[#87aeb5] px-6 py-2 text-white rounded-md">
          Try Now
        </button>
      </section>

      {/* Location Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">LOCATION</h2>
        <div className="bg-[#87aeb5] h-[20px] w-1/2"></div>
        <div className="bg-[#87aeb5] h-[20px] w-1/3"></div>
        <div className="bg-[#87aeb5] h-[20px] w-1/4"></div>
      </section>

    </main>
  );
}
