import React, { useState } from "react";

const initialProducts = [
  {
    title: "Wireless Headphones",
    desc: "Noise cancellation + premium sound",
    link: "#",
    img: "https://via.placeholder.com/300",
  },
  {
    title: "Smart Watch",
    desc: "Fitness tracking + notifications",
    link: "#",
    img: "https://via.placeholder.com/300",
  }
];

const blogPosts = [
  {
    title: "Top 10 Amazon Gadgets Under ₹999",
    desc: "Discover budget-friendly gadgets that are trending right now.",
  },
  {
    title: "Best Home Decor Finds 2026",
    desc: "Upgrade your home with these aesthetic and affordable picks.",
  }
];

export default function SmartCartPicks() {
  const [search, setSearch] = useState("");

  const filtered = initialProducts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f1eb] text-gray-800">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-white shadow-sm">
        <h1 className="text-2xl font-bold">SmartCart Picks</h1>
        <nav className="space-x-6 text-sm">
          <a href="#home">Home</a>
          <a href="#deals">Deals</a>
          <a href="#blog">Blog</a>
          <a href="#about">About</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-16 px-6">
        <h2 className="text-4xl font-bold mb-4">Top Deals Today 🔥</h2>
        <p className="max-w-xl mx-auto mb-6">
          Trending Amazon products & best offers updated daily.
        </p>
      </section>

      {/* Search */}
      <div className="px-6 mb-4">
        <input
          type="text"
          placeholder="Search deals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-xl border"
        />
      </div>

      {/* Products */}
      <section id="deals" className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {filtered.map((p, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl shadow">
            <img src={p.img} alt={p.title} className="rounded-xl mb-4" />
            <h3 className="font-semibold mb-2">{p.title}</h3>
            <p className="text-sm mb-3">{p.desc}</p>
            <a href={p.link} target="_blank" className="bg-black text-white px-4 py-2 rounded-xl text-sm inline-block">
              Buy on Amazon
            </a>
          </div>
        ))}
      </section>

      {/* Blog Section */}
      <section id="blog" className="p-10 bg-white">
        <h2 className="text-2xl font-bold mb-6 text-center">Latest Blog Posts</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {blogPosts.map((post, i) => (
            <div key={i} className="p-6 rounded-2xl shadow bg-[#f9f7f3]">
              <h3 className="font-semibold mb-2">{post.title}</h3>
              <p className="text-sm mb-3">{post.desc}</p>
              <button className="text-black underline text-sm">Read More</button>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="p-10 text-center">
        <h2 className="text-2xl font-bold mb-4">About</h2>
        <p className="max-w-2xl mx-auto">
          We help you find the best Amazon deals, trending products, and useful everyday items.
        </p>
      </section>

      {/* Footer */}
      <footer className="text-center p-6 text-sm text-gray-500">
        © {new Date().getFullYear()} SmartCart Picks | Affiliate Disclaimer: We may earn commissions.
      </footer>
    </div>
  );
}
