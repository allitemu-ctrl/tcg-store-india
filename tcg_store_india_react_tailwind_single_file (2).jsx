import React, { useState } from 'react';

// TCG Store India - Single-file React component
// Tailwind CSS required in the project for styling.
// Place product images in /public/images/ and update filenames if needed.
// - naruto1.png (Naruto Kayou / Animax)
// - cricket2012.png (Cricket Attax 2012)
// - ben10.png (Ben 10 Champions)
// - placeholder.png (for missing Pokemon image)

export default function TCGStoreIndia() {
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState('');
  const [orders, setOrders] = useState([]);
  const [checkoutData, setCheckoutData] = useState({ name: '', email: '', phone: '', address: '' });
  const [loading, setLoading] = useState(false);

  const products = [
    // Naruto
    {
      id: 'naruto-kayou',
      category: 'Naruto Products',
      title: 'Naruto Kayou Tier 2 Wave 7',
      price: 50,
      image: '/images/naruto1.png',
      stock: 10,
    },
    {
      id: 'naruto-topps',
      category: 'Naruto Products',
      title: 'Naruto Topps Pack',
      price: 30,
      image: '/images/animax.png',
      stock: 8,
    },
    // Pokemon section (no image provided)
    {
      id: 'pokemon-korean',
      category: 'Pokemon Packs',
      title: 'Korean Packs',
      price: 0,
      image: '/images/placeholder.png',
      stock: 0,
    },
    {
      id: 'pokemon-japanese',
      category: 'Pokemon Packs',
      title: 'Japanese Packs',
      price: 0,
      image: '/images/placeholder.png',
      stock: 0,
    },
    {
      id: 'pokemon-single',
      category: 'Pokemon Packs',
      title: 'Single Cards',
      price: 0,
      image: '/images/placeholder.png',
      stock: 0,
    },
    // Cricket
    {
      id: 'cricket-2012',
      category: 'Cricket Attax',
      title: 'Cricket Attax 2012',
      price: 20,
      image: '/images/cricket2012.png',
      stock: 12,
    },
    // Ben 10
    {
      id: 'ben10-champ',
      category: 'Ben 10 Packs',
      title: 'Ben 10 Champions Pack',
      price: 39,
      image: '/images/ben10.png',
      stock: 6,
    },
  ];

  const categories = [
    'Naruto Products',
    'Pokemon Packs',
    'Cricket Attax',
    'Ben 10 Packs',
  ];

  function addToCart(product) {
    if (product.stock <= 0) return;
    setCart((c) => [...c, product]);
  }

  function removeFromCart(index) {
    setCart((c) => c.filter((_, i) => i !== index));
  }

  function subtotal() {
    return cart.reduce((s, p) => s + (p.price || 0), 0);
  }

  async function placeOrder() {
    // Basic validation
    if (!checkoutData.name || !checkoutData.email || cart.length === 0) {
      alert('Please add items to cart and fill in name & email.');
      return;
    }
    setLoading(true);

    // NOTE: This demo uses a fake API endpoint. To actually receive emails at anigaming305@gmail.com
    // you must either:
    // 1) Implement a backend endpoint (/api/order) that sends an email using nodemailer / SendGrid / Mailgun
    // 2) Use a service like EmailJS from the frontend
    // 3) Use serverless functions (Vercel, Netlify) to receive order and forward to your Gmail.

    // Example payload
    const payload = {
      customer: { ...checkoutData },
      items: cart.map((p) => ({ id: p.id, title: p.title, price: p.price })),
      total: subtotal(),
      time: new Date().toISOString(),
    };

    try {
      // Placeholder: call your backend here
      // const res = await fetch('/api/order', { method: 'POST', body: JSON.stringify(payload) });
      // const json = await res.json();

      // For demo, just store locally and show success
      setOrders((o) => [payload, ...o]);
      setCart([]);
      setCheckoutData({ name: '', email: '', phone: '', address: '' });
      alert('Order placed (demo). To enable real emails, follow the comments in code.');
    } catch (e) {
      console.error(e);
      alert('Order failed — check console.');
    } finally {
      setLoading(false);
    }
  }

  // Simple filter/search
  const filtered = products.filter((p) => {
    const inQuery = !query || p.title.toLowerCase().includes(query.toLowerCase());
    return inQuery;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-yellow-50 to-white">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="rounded-full bg-black text-white px-3 py-2 font-bold">TCG</div>
          <div>
            <h1 className="text-2xl font-extrabold">TCG Store India</h1>
            <p className="text-sm text-gray-600">Modern • Fast • Anime & TCG packs</p>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search packs..."
            className="border rounded px-3 py-2"
          />
          <button className="bg-orange-500 text-white px-4 py-2 rounded shadow">Shop</button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
        {/* Left: Catalog */}
        <section className="md:col-span-3">
          <div className="mb-4">
            <h2 className="text-xl font-bold">Best Selling</h2>
            <p className="text-sm text-gray-500">Top picks for collectors — enter to explore</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <div key={p.id} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-4 flex flex-col items-center">
                  <img src={p.image} alt={p.title} className="h-36 object-contain mb-3" />
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-500">{p.category}</p>
                  <div className="mt-3 flex items-center justify-between w-full">
                    <div>
                      {p.price > 0 ? <span className="font-bold">₹{p.price}</span> : <span className="text-gray-400">Price on request</span>}
                    </div>
                    <div>
                      {p.stock <= 0 ? (
                        <span className="px-3 py-1 bg-gray-200 text-gray-500 rounded">Out of stock</span>
                      ) : (
                        <button onClick={() => addToCart(p)} className="bg-blue-600 text-white px-3 py-1 rounded">Add</button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right: Cart & Checkout */}
        <aside className="md:col-span-1 bg-white p-4 rounded-xl shadow sticky top-6 h-fit">
          <h3 className="font-bold text-lg">Your Cart</h3>
          <div className="divide-y mt-3">
            {cart.length === 0 && <p className="text-sm text-gray-500 py-4">Cart is empty — add best sellers.</p>}
            {cart.map((c, i) => (
              <div key={i} className="py-2 flex items-center gap-3">
                <img src={c.image} className="h-12 w-12 object-contain" />
                <div className="flex-1">
                  <div className="font-medium">{c.title}</div>
                  <div className="text-sm text-gray-500">₹{c.price}</div>
                </div>
                <button onClick={() => removeFromCart(i)} className="text-sm text-red-500">Remove</button>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-sm text-gray-600">
              <div>Subtotal</div>
              <div className="font-bold">₹{subtotal()}</div>
            </div>

            <div className="mt-3">
              <h4 className="font-semibold">Customer Details</h4>
              <input className="w-full border rounded px-2 py-1 mt-2" placeholder="Name" value={checkoutData.name} onChange={(e)=>setCheckoutData({...checkoutData, name: e.target.value})} />
              <input className="w-full border rounded px-2 py-1 mt-2" placeholder="Email" value={checkoutData.email} onChange={(e)=>setCheckoutData({...checkoutData, email: e.target.value})} />
              <input className="w-full border rounded px-2 py-1 mt-2" placeholder="Phone" value={checkoutData.phone} onChange={(e)=>setCheckoutData({...checkoutData, phone: e.target.value})} />
              <textarea className="w-full border rounded px-2 py-1 mt-2" placeholder="Address" value={checkoutData.address} onChange={(e)=>setCheckoutData({...checkoutData, address: e.target.value})} />

              <button onClick={placeOrder} disabled={loading} className="w-full mt-3 bg-green-600 text-white py-2 rounded font-bold">{loading ? 'Placing...' : 'Place Order (Demo)'}</button>

              <p className="text-xs text-gray-500 mt-2">Note: This demo stores orders locally in the browser. To receive real emails at anigaming305@gmail.com, connect the frontend to a backend (see code comments).</p>
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-semibold">Orders (Demo)</h4>
            <div className="max-h-40 overflow-auto mt-2 text-sm">
              {orders.length === 0 && <p className="text-gray-500">No orders yet.</p>}
              {orders.map((o,i)=> (
                <div key={i} className="border-b py-2">
                  <div className="font-medium">{o.customer.name} — ₹{o.total}</div>
                  <div className="text-xs text-gray-500">{new Date(o.time).toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      <footer className="max-w-6xl mx-auto p-6 text-center text-sm text-gray-500">
        Built with ❤️ for collectors — TCG Store India
      </footer>
    </div>
  );
}
