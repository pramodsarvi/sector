"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  Heart,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Share2,
  ShoppingBag,
  Star,
  Store,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

const storeData = {
  "prasad-electronics": {
    name: "Prasad Electronics",
    category: "Electronics & accessories",
    rating: "4.8",
    reviews: "128",
    distance: "0.3 km",
    closes: "7:00 PM",
    address: "80 Feet Road, Koramangala, Bengaluru 560034",
    description: "Trusted neighbourhood electronics, helpful advice, and quick local pickup—all in one place.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1600&q=90",
    logo: "PE",
    accent: "#dce9ff",
    products: [
      ["Studio Headphones", "₹7,999", "15% off", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85"],
      ["Portable Speaker", "₹4,490", "Popular", "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85"],
      ["Mechanical Keyboard", "₹5,290", "New", "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=85"],
    ],
  },
  "paper-and-bean": {
    name: "The Paper & Bean",
    category: "Books · Coffee · Gifts",
    rating: "4.9",
    reviews: "214",
    distance: "0.6 km",
    closes: "8:30 PM",
    address: "5th Block, Koramangala, Bengaluru 560095",
    description: "A quiet neighbourhood corner for beautiful books, careful coffee, and thoughtfully chosen gifts.",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=90",
    logo: "PB",
    accent: "#f5e7d6",
    products: [
      ["AeroPress Clear", "₹4,390", "Bestseller", "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=700&q=85"],
      ["House Blend Beans", "₹680", "Local pick", "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=700&q=85"],
      ["Everyday Journal", "₹790", "New", "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=700&q=85"],
    ],
  },
  "green-basket": {
    name: "Green Basket",
    category: "Fresh produce & pantry",
    rating: "4.7",
    reviews: "96",
    distance: "0.9 km",
    closes: "7:00 PM",
    address: "Ejipura Main Road, Bengaluru 560047",
    description: "Seasonal produce and pantry staples sourced from nearby farms and independent makers.",
    image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1600&q=90",
    logo: "GB",
    accent: "#e3f0d8",
    products: [
      ["Weekend Veg Box", "₹890", "Farm fresh", "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=85"],
      ["Avocado Pack", "₹420", "In season", "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=700&q=85"],
      ["Artisan Sourdough", "₹290", "Today only", "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=85"],
    ],
  },
};

export function ShopDetail({ slug }: { slug: string }) {
  const store = storeData[slug as keyof typeof storeData] ?? storeData["prasad-electronics"];
  const [savedStore, setSavedStore] = useState(false);
  const [savedProducts, setSavedProducts] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState("");

  const products = useMemo(() => store.products.filter(([name]) => name.toLowerCase().includes(query.toLowerCase())), [query, store.products]);

  function notify(text: string) {
    setToast(text);
    window.setTimeout(() => setToast(""), 2200);
  }

  function toggleProduct(name: string) {
    setSavedProducts((items) => items.includes(name) ? items.filter((item) => item !== name) : [...items, name]);
  }

  return (
    <main className="shop-page">
      <header className="shop-topbar">
        <a className="brand shop-brand" href="/"><span className="brand-mark"><span /></span><span>SCTR</span></a>
        <div className="shop-breadcrumb"><a href="/">Discover</a><ChevronRight size={13} /><span>{store.name}</span></div>
        <div className="shop-top-actions"><a href="/messages"><MessageCircle size={18} /></a><a href="/profile" className="top-avatar">MM</a></div>
      </header>

      <div className="shop-detail-shell">
        <a className="shop-back" href="/"><ArrowLeft size={16} /> Back to Discover</a>
        <section className="shop-hero">
          <img src={store.image} alt={`${store.name} storefront`} />
          <div className="shop-hero-shade" />
          <div className="shop-hero-actions"><button onClick={() => setSavedStore(!savedStore)} aria-label="Save store"><Heart size={18} fill={savedStore ? "currentColor" : "none"} /></button><button onClick={() => notify("Share link copied")} aria-label="Share store"><Share2 size={18} /></button></div>
          <div className="shop-hero-copy"><span className="shop-open"><i /> Open now</span><h1>{store.name}</h1><p>{store.category}</p></div>
        </section>

        <section className="shop-summary-card">
          <div className="shop-summary-main"><div className="shop-logo" style={{ background: store.accent }}>{store.logo}</div><div><span className="eyebrow simple">Verified local business</span><h2>{store.name}</h2><p>{store.description}</p></div></div>
          <div className="shop-facts"><div><Star size={16} fill="currentColor" /><span><strong>{store.rating}</strong><small>{store.reviews} reviews</small></span></div><div><MapPin size={17} /><span><strong>{store.distance}</strong><small>from you</small></span></div><div><Clock3 size={17} /><span><strong>Open now</strong><small>Closes {store.closes}</small></span></div></div>
          <div className="shop-address"><MapPin size={18} /><div><strong>{store.address}</strong><small>Pickup counter available inside</small></div><button onClick={() => notify("Directions opened in demo mode")}><Navigation size={16} /> Directions</button></div>
        </section>

        <section className="shop-action-row">
          <button className="shop-call" onClick={() => notify(`Calling ${store.name} in demo mode`)}><Phone size={18} /><span><strong>Call store</strong><small>Ask about availability</small></span></button>
          <button className="shop-message" onClick={() => window.location.assign("/messages")}><MessageCircle size={18} /><span><strong>Send a message</strong><small>Usually replies today</small></span></button>
          <button className="shop-pickup" onClick={() => notify("Choose a product below to reserve pickup")}><ShoppingBag size={18} /><span><strong>Reserve pickup</strong><small>Ready when you are</small></span></button>
        </section>

        <section className="shop-products-section">
          <div className="shop-section-title"><div><span className="eyebrow simple">Available today</span><h2>Shop their products</h2></div><label><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search this store" /></label></div>
          <div className="shop-product-grid">
            {products.map(([name, price, tag, image]) => <article className="shop-product-card" key={name}>
              <div><img src={image} alt={name} /><span>{tag}</span><button onClick={() => toggleProduct(name)} aria-label={`Save ${name}`}><Heart size={16} fill={savedProducts.includes(name) ? "currentColor" : "none"} /></button></div>
              <small>{store.name}</small><h3>{name}</h3><div className="shop-product-bottom"><strong>{price}</strong><button onClick={() => notify(`${name} reserved for pickup`)}>Reserve <ArrowRight size={14} /></button></div>
            </article>)}
          </div>
          {!products.length && <div className="shop-empty"><Search size={25} /><strong>No matching products</strong><button onClick={() => setQuery("")}>Clear search</button></div>}
        </section>

        <section className="shop-confidence"><div><Store size={22} /><span><strong>Shop local with confidence</strong><small>Verified business information and community ratings.</small></span></div><div><Check size={22} /><span><strong>Free pickup reservations</strong><small>No payment required until you collect.</small></span></div><div><MessageCircle size={22} /><span><strong>Talk to a real person</strong><small>Message the store before making the trip.</small></span></div></section>
      </div>
      {toast && <div className="toast"><Check size={17} /> {toast}<button onClick={() => setToast("")} aria-label="Dismiss"><X size={14} /></button></div>}
    </main>
  );
}
