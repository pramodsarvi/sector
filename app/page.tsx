"use client";

import {
  ArrowRight,
  Bell,
  Bookmark,
  Building2,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Compass,
  ExternalLink,
  Heart,
  Home,
  LayoutDashboard,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Send,
  Settings,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Sun,
  ShieldCheck,
  TrendingUp,
  User,
  X,
  Zap,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Tab = "discover" | "chats" | "store" | "profile";

const shops = [
  {
    name: "Prasad Electronics",
    category: "Electronics",
    distance: "0.3 km",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85",
    color: "#dbe9ff",
  },
  {
    name: "The Paper & Bean",
    category: "Books · Coffee",
    distance: "0.6 km",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
    color: "#f4e8d8",
  },
  {
    name: "Green Basket",
    category: "Fresh produce",
    distance: "0.9 km",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=900&q=85",
    color: "#e4f0db",
  },
];

const products = [
  {
    name: "AeroPress Clear",
    shop: "The Paper & Bean",
    price: "₹4,390",
    tag: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Studio Headphones",
    shop: "Prasad Electronics",
    price: "₹7,999",
    tag: "15% off",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Monstera Planter",
    shop: "Urban Pots",
    price: "₹1,290",
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=85",
  },
  {
    name: "Weekend Tote",
    shop: "The Local Edit",
    price: "₹1,850",
    tag: "Local pick",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85",
  },
];

const conversations = [
  { name: "Angel & Fraud", message: "Your pickup is ready ✨", time: "10:32", unread: 2, color: "#d8f65b" },
  { name: "Prasad Electronics", message: "Yes, it comes with a warranty.", time: "9:18", unread: 0, color: "#dce9ff" },
  { name: "The Paper & Bean", message: "Thank you! See you again.", time: "Fri", unread: 0, color: "#f7dfcc" },
];

const nav = [
  { id: "discover" as Tab, label: "Discover", icon: Compass },
  { id: "chats" as Tab, label: "Messages", icon: MessageCircle },
  { id: "store" as Tab, label: "Store", icon: Store },
  { id: "profile" as Tab, label: "Profile", icon: User },
];

function IconButton({ children, label, onClick }: { children: React.ReactNode; label: string; onClick?: () => void }) {
  return (
    <button className="icon-button" aria-label={label} onClick={onClick}>
      {children}
    </button>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>("discover");
  const [search, setSearch] = useState("");
  const [selectedChat, setSelectedChat] = useState(0);
  const [message, setMessage] = useState("");
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>(["Studio Headphones"]);
  const [selectedProduct, setSelectedProduct] = useState<(typeof products)[number] | null>(null);
  const [signOutOpen, setSignOutOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const syncTabFromHash = () => {
      const tab = window.location.hash.replace("#", "") as Tab;
      if (nav.some((item) => item.id === tab)) setActiveTab(tab);
    };
    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);
    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((item) => `${item.name} ${item.shop}`.toLowerCase().includes(query));
  }, [search]);

  function notify(text: string) {
    setToast(text);
    window.setTimeout(() => setToast(""), 2200);
  }

  function sendMessage(event: FormEvent) {
    event.preventDefault();
    if (!message.trim()) return;
    setSentMessages((current) => [...current, message.trim()]);
    setMessage("");
  }

  function toggleSaved(name: string) {
    setSaved((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );
  }

  function navigateTo(tab: Tab) {
    setActiveTab(tab);
    window.history.replaceState(null, "", `#${tab}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const activeTitle = nav.find((item) => item.id === activeTab)?.label;

  return (
    <main className={dark ? "app dark" : "app"}>
      <aside className="sidebar">
        <button className="brand" onClick={() => navigateTo("discover")} aria-label="SCTR home">
          <span className="brand-mark"><span /></span>
          <span>SCTR</span>
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <p className="nav-kicker">Explore</p>
          {nav.slice(0, 2).map(({ id, label, icon: Icon }) => (
            <button key={id} className={activeTab === id ? "nav-item active" : "nav-item"} onClick={() => navigateTo(id)}>
              <Icon size={19} strokeWidth={1.9} />
              <span>{label}</span>
              {id === "chats" && <span className="nav-count">2</span>}
            </button>
          ))}
          <p className="nav-kicker second">Workspace</p>
          {nav.slice(2).map(({ id, label, icon: Icon }) => (
            <button key={id} className={activeTab === id ? "nav-item active" : "nav-item"} onClick={() => navigateTo(id)}>
              <Icon size={19} strokeWidth={1.9} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-promo">
          <div className="promo-icon"><Zap size={17} fill="currentColor" /></div>
          <strong>Grow your store</strong>
          <p>Finish your profile to get 2× more discovery.</p>
          <button onClick={() => navigateTo("store")}>View progress <ArrowRight size={14} /></button>
        </div>

        <div className="sidebar-user">
          <div className="avatar avatar-small">MM</div>
          <div><strong>Maverick Medium</strong><span>Member</span></div>
          <MoreHorizontal size={18} />
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark"><span /></span><strong>SCTR</strong></div>
          <button className="location-pill"><MapPin size={16} /> <span>Koramangala, Bengaluru</span> <ChevronDown size={14} /></button>
          <div className="topbar-actions">
            <IconButton label="Help"><CircleHelp size={19} /></IconButton>
            <IconButton label="Notifications"><Bell size={19} /><i className="notification-dot" /></IconButton>
            <div className="top-avatar">MM</div>
          </div>
        </header>

        <div className={`content page-${activeTab}`}>
          <div className="mobile-page-title"><span>{activeTitle}</span><button><Menu size={21} /></button></div>
          {activeTab === "discover" && (
            <DiscoverView
              search={search}
              setSearch={setSearch}
              products={filteredProducts}
              saved={saved}
              toggleSaved={toggleSaved}
              openProduct={setSelectedProduct}
              notify={notify}
              setActiveTab={navigateTo}
            />
          )}
          {activeTab === "chats" && (
            <ChatsView
              selectedChat={selectedChat}
              setSelectedChat={setSelectedChat}
              message={message}
              setMessage={setMessage}
              sentMessages={sentMessages}
              sendMessage={sendMessage}
              notify={notify}
            />
          )}
          {activeTab === "store" && <StoreView notify={notify} />}
          {activeTab === "profile" && (
            <ProfileView dark={dark} setDark={setDark} setSignOutOpen={setSignOutOpen} notify={notify} />
          )}
        </div>
      </section>

      <nav className="mobile-nav" aria-label="Mobile navigation">
        {nav.map(({ id, label, icon: Icon }) => (
          <button key={id} className={activeTab === id ? "active" : ""} onClick={() => navigateTo(id)}>
            <Icon size={21} strokeWidth={activeTab === id ? 2.3 : 1.8} />
            <span>{label}</span>
            {id === "chats" && <i />}
          </button>
        ))}
      </nav>

      {selectedProduct && (
        <div className="modal-backdrop" onMouseDown={() => setSelectedProduct(null)}>
          <article className="product-modal" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)} aria-label="Close"><X size={19} /></button>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="modal-content">
              <span className="status-pill"><span /> Available for pickup</span>
              <h2>{selectedProduct.name}</h2>
              <p className="modal-price">{selectedProduct.price}</p>
              <p className="modal-copy">Curated by {selectedProduct.shop}. Reserve now and collect from the store at a time that works for you.</p>
              <div className="modal-actions">
                <button className="primary-button" onClick={() => { notify("Pickup reserved — check Messages"); setSelectedProduct(null); }}><ShoppingBag size={17} /> Reserve pickup</button>
                <button className="secondary-button" onClick={() => toggleSaved(selectedProduct.name)}><Heart size={17} fill={saved.includes(selectedProduct.name) ? "currentColor" : "none"} /> Save</button>
              </div>
            </div>
          </article>
        </div>
      )}

      {signOutOpen && (
        <div className="modal-backdrop" onMouseDown={() => setSignOutOpen(false)}>
          <article className="confirm-modal" onMouseDown={(event) => event.stopPropagation()}>
            <div className="confirm-icon"><User size={25} /></div>
            <h2>Sign out of SCTR?</h2>
            <p>You’ll need to sign in again to manage your profile and store.</p>
            <div className="confirm-actions">
              <button className="secondary-button" onClick={() => setSignOutOpen(false)}>Stay signed in</button>
              <button className="danger-button" onClick={() => { setSignOutOpen(false); notify("Demo mode — you’re still signed in"); }}>Sign out</button>
            </div>
          </article>
        </div>
      )}

      {toast && <div className="toast"><Check size={17} /> {toast}</div>}
    </main>
  );
}

function DiscoverView({ search, setSearch, products, saved, toggleSaved, openProduct, notify, setActiveTab }: {
  search: string;
  setSearch: (value: string) => void;
  products: typeof products;
  saved: string[];
  toggleSaved: (name: string) => void;
  openProduct: (product: (typeof products)[number]) => void;
  notify: (text: string) => void;
  setActiveTab: (tab: Tab) => void;
}) {
  return (
    <>
      <section className="discover-hero">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={14} /> Curated around you</span>
          <h1>Everything nearby.<br /><em>Picked for you.</em></h1>
          <p>Discover thoughtful products, trusted neighbourhood stores, and pickup without the wait.</p>
          <label className="hero-search">
            <Search size={21} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products, shops or categories" />
            <button aria-label="Search"><ArrowRight size={18} /></button>
          </label>
          <div className="popular-searches"><span>Popular:</span><button onClick={() => setSearch("Headphones")}>Headphones</button><button onClick={() => setSearch("AeroPress")}>Coffee</button><button onClick={() => setSearch("Planter")}>Plants</button></div>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />
          <div className="floating-card float-store">
            <span className="floating-icon"><Store size={19} /></span>
            <div><small>OPEN NEARBY</small><strong>48 local stores</strong></div>
          </div>
          <div className="floating-card float-rating"><Star size={18} fill="currentColor" /><div><strong>4.9</strong><small>community rating</small></div></div>
          <div className="hero-center"><ShoppingBag size={54} strokeWidth={1.5} /><span>LOCAL<br />LOOKS<br />GOOD</span></div>
        </div>
      </section>

      <section className="category-row" aria-label="Categories">
        {[
          ["All nearby", Compass, true], ["Electronics", Zap], ["Home", Home], ["Fashion", Bookmark], ["Books", Package], ["More", MoreHorizontal],
        ].map(([label, Icon, active]) => {
          const CategoryIcon = Icon as typeof Compass;
          return <button key={label as string} className={active ? "category active" : "category"}><span><CategoryIcon size={19} /></span>{label as string}</button>;
        })}
      </section>

      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow simple">In your neighbourhood</span><h2>Local favourites</h2></div><button onClick={() => notify("All stores are now visible")}>View all <ArrowRight size={15} /></button></div>
        <div className="shop-grid">
          {shops.map((shop, index) => (
            <article className="shop-card" key={shop.name} onClick={() => notify(`${shop.name} selected`)}>
              <div className="shop-image" style={{ backgroundColor: shop.color }}><img src={shop.image} alt="" /><span className="distance"><MapPin size={12} /> {shop.distance}</span><button aria-label={`Save ${shop.name}`} onClick={(event) => event.stopPropagation()}><Heart size={16} /></button></div>
              <div className="shop-details"><div><span>{shop.category}</span><h3>{shop.name}</h3></div><div className="rating"><Star size={13} fill="currentColor" /> {shop.rating}</div></div>
              <div className="shop-meta"><span className="open-dot" /> Open until {index === 1 ? "8:30" : "7:00"} PM <ChevronRight size={15} /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block products-section">
        <div className="section-heading"><div><span className="eyebrow simple">Fresh finds</span><h2>Trending near you</h2></div><button>View all <ArrowRight size={15} /></button></div>
        {products.length ? <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name} onClick={() => openProduct(product)}>
              <div className="product-image"><img src={product.image} alt={product.name} /><span>{product.tag}</span><button aria-label={`Save ${product.name}`} className={saved.includes(product.name) ? "saved" : ""} onClick={(event) => { event.stopPropagation(); toggleSaved(product.name); }}><Heart size={16} fill={saved.includes(product.name) ? "currentColor" : "none"} /></button></div>
              <div className="product-info"><small>{product.shop}</small><h3>{product.name}</h3><div><strong>{product.price}</strong><button aria-label={`View ${product.name}`}><ArrowRight size={15} /></button></div></div>
            </article>
          ))}
        </div> : <div className="empty-state"><Search size={28} /><h3>No close matches</h3><p>Try a broader product or store name.</p><button onClick={() => setSearch("")}>Clear search</button></div>}
      </section>

      <section className="merchant-banner">
        <div><span className="eyebrow"><TrendingUp size={14} /> Built for local business</span><h2>Your neighbourhood is already looking.</h2><p>Launch your storefront, answer customers, and manage pickup requests from one calm workspace.</p><button onClick={() => setActiveTab("store")}>Open merchant studio <ArrowRight size={16} /></button></div>
        <div className="banner-preview"><img src="/og.png" alt="SCTR merchant studio preview" /></div>
      </section>
    </>
  );
}

function ChatsView({ selectedChat, setSelectedChat, message, setMessage, sentMessages, sendMessage, notify }: {
  selectedChat: number;
  setSelectedChat: (index: number) => void;
  message: string;
  setMessage: (value: string) => void;
  sentMessages: string[];
  sendMessage: (event: FormEvent) => void;
  notify: (text: string) => void;
}) {
  const [filter, setFilter] = useState<"all" | "unread" | "pickups">("all");
  const [query, setQuery] = useState("");
  const current = conversations[selectedChat];
  const filteredConversations = conversations.filter((chat) => {
    const matchesQuery = chat.name.toLowerCase().includes(query.toLowerCase());
    if (filter === "unread") return matchesQuery && chat.unread > 0;
    if (filter === "pickups") return matchesQuery && chat.name === "Angel & Fraud";
    return matchesQuery;
  });
  return (
    <section className="chat-page">
      <div className="page-intro"><div><span className="eyebrow simple">Stay connected</span><h1>Messages</h1><p>Questions, reservations, and friendly neighbourhood updates.</p></div><button className="primary-button" onClick={() => notify("New message composer opened in demo mode")}><Plus size={16} /> New message</button></div>
      <div className="chat-shell">
        <aside className="conversation-panel">
          <div className="conversation-title"><strong>Inbox</strong><span>{conversations.length} conversations</span></div>
          <label className="mini-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search conversations" /></label>
          <div className="chat-filter"><button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button><button className={filter === "unread" ? "active" : ""} onClick={() => setFilter("unread")}>Unread</button><button className={filter === "pickups" ? "active" : ""} onClick={() => setFilter("pickups")}>Pickups</button></div>
          <div className="conversation-list">
          {filteredConversations.map((chat) => {
            const index = conversations.indexOf(chat);
            return (
            <button className={selectedChat === index ? "conversation active" : "conversation"} key={chat.name} onClick={() => setSelectedChat(index)}>
              <span className="chat-avatar" style={{ background: chat.color }}>{chat.name.split(" ").map((word) => word[0]).slice(0, 2)}</span>
              <span className="chat-summary"><strong>{chat.name}</strong><small>{chat.message}</small></span>
              <span className="chat-status"><small>{chat.time}</small>{chat.unread > 0 && <i>{chat.unread}</i>}</span>
            </button>
          )})}
          {!filteredConversations.length && <div className="empty-conversations">No messages match this view.</div>}
          </div>
        </aside>
        <article className="thread-panel">
          <header className="thread-header"><span className="chat-avatar" style={{ background: current.color }}>{current.name.split(" ").map((word) => word[0]).slice(0, 2)}</span><div><strong>{current.name}</strong><span><i /> {current.name === "Angel & Fraud" ? "Typically replies in minutes" : "Usually replies today"}</span></div><IconButton label="More options"><MoreHorizontal size={19} /></IconButton></header>
          <div className="thread-body">
            <span className="date-marker">Today</span>
            <div className="bubble incoming">{current.name === "Angel & Fraud" ? "Hi Maverick! Your order is packed and ready for pickup." : current.name === "Prasad Electronics" ? "Yes — the Studio Headphones come with a one-year warranty and are available today." : "We’re open until 8:30 PM today. Would you like us to keep it aside?"}<small>{current.name === "Angel & Fraud" ? "10:26" : current.name === "Prasad Electronics" ? "9:15" : "Yesterday"}</small></div>
            <div className="bubble outgoing">{current.name === "Angel & Fraud" ? "Perfect, I’ll be there in about 20 minutes." : current.name === "Prasad Electronics" ? "Perfect, please keep one aside for me." : "Yes please — I’ll come by after work."}<small>{current.name === "Angel & Fraud" ? "10:29 · Read" : "10:31 · Delivered"}</small></div>
            {current.name === "Angel & Fraud" ? <div className="pickup-card"><span><ShoppingBag size={20} /></span><div><small>PICKUP #SCTR-482</small><strong>Ready at {current.name}</strong><p>Collect before 7:00 PM</p></div><ChevronRight size={18} /></div> : <div className="product-context"><span><Package size={19} /></span><div><small>DISCUSSING</small><strong>{current.name === "Prasad Electronics" ? "Studio Headphones" : "AeroPress Clear"}</strong></div><span>{current.name === "Prasad Electronics" ? "₹7,999" : "₹4,390"}</span></div>}
            {sentMessages.map((text, index) => <div className="bubble outgoing" key={`${text}-${index}`}>{text}<small>Now · Sent</small></div>)}
          </div>
          <form className="message-composer" onSubmit={sendMessage}><button type="button" aria-label="Add attachment"><Plus size={19} /></button><input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a message…" /><button className="send-button" aria-label="Send message"><Send size={17} /></button></form>
        </article>
      </div>
    </section>
  );
}

function StoreView({ notify }: { notify: (text: string) => void }) {
  return (
    <section className="store-page">
      <div className="page-intro"><div><span className="eyebrow simple">Merchant studio</span><h1>Good morning, Maverick.</h1><p>Here’s what’s happening with your store today.</p></div><button className="primary-button" onClick={() => notify("Product editor opened in demo mode")}><Plus size={16} /> Add product</button></div>
      <div className="store-status-card">
        <div className="store-brand"><span><Store size={24} /></span><div><h2>PK Automotives</h2><p><i /> Live · Koramangala</p></div></div>
        <div className="store-stats">
          <div><span>Today’s views</span><strong>248</strong><small className="positive">↑ 18%</small></div>
          <div><span>Messages</span><strong>12</strong><small>3 unread</small></div>
          <div><span>Pickups</span><strong>08</strong><small>2 pending</small></div>
          <div><span>Products</span><strong>24</strong><small>2 low stock</small></div>
        </div>
        <button className="secondary-button"><ExternalLink size={15} /> View storefront</button>
      </div>
      <div className="dashboard-grid">
        <article className="analytics-card panel-card">
          <div className="panel-heading"><div><span>Store reach</span><h2>1,824 people found you</h2></div><button>This month <ChevronDown size={14} /></button></div>
          <div className="chart-wrap"><div className="chart-scale"><span>2k</span><span>1k</span><span>0</span></div><div className="bar-chart">{[30, 50, 42, 68, 56, 78, 92, 72, 98, 88, 110, 126].map((height, index) => <i key={index} style={{ height: `${height}px` }} className={index === 11 ? "active" : ""} />)}</div></div>
          <div className="chart-footer"><span>Discovery <strong>62%</strong></span><span>Shared links <strong>24%</strong></span><span>Messages <strong>14%</strong></span></div>
        </article>
        <article className="health-card panel-card">
          <div className="panel-heading"><div><span>Store health</span><h2>You’re 72% ready</h2></div><span className="health-score">72</span></div>
          <div className="progress-track"><i /></div>
          <div className="health-list">
            <div className="done"><span><Check size={15} /></span><p><strong>Store is live</strong><small>Visible to nearby customers</small></p></div>
            <div className="done"><span><Check size={15} /></span><p><strong>Contact details</strong><small>Phone and opening hours added</small></p></div>
            <div><span><Plus size={15} /></span><p><strong>Add a banner</strong><small>Strong stores get more visits</small></p><ChevronRight size={16} /></div>
            <div><span><Plus size={15} /></span><p><strong>Add 3 more products</strong><small>Build confidence with choice</small></p><ChevronRight size={16} /></div>
          </div>
        </article>
        <article className="actions-card panel-card">
          <div className="panel-heading"><div><span>Quick actions</span><h2>Keep things moving</h2></div></div>
          <div className="quick-actions">
            {[[Plus, "Add product", "Create a new listing"], [Package, "Manage catalog", "24 live products"], [MessageCircle, "Reply to chats", "3 need attention"], [Settings, "Store settings", "Hours, contact, details"]].map(([Icon, title, subtitle]) => {
              const ActionIcon = Icon as typeof Plus;
              return <button key={title as string} onClick={() => notify(`${title} opened in demo mode`)}><span><ActionIcon size={18} /></span><div><strong>{title as string}</strong><small>{subtitle as string}</small></div><ChevronRight size={16} /></button>;
            })}
          </div>
        </article>
        <article className="activity-card panel-card">
          <div className="panel-heading"><div><span>Recent activity</span><h2>Today at your store</h2></div><button>View all</button></div>
          <div className="activity-list">
            <div><span className="activity-icon lime"><ShoppingBag size={16} /></span><p><strong>New pickup request</strong><small>Studio Headphones · 8 min ago</small></p><span>₹7,999</span></div>
            <div><span className="activity-icon blue"><MessageCircle size={16} /></span><p><strong>New message</strong><small>“Is this available today?” · 26 min ago</small></p><button>Reply</button></div>
            <div><span className="activity-icon sand"><Star size={16} /></span><p><strong>Fresh 5-star review</strong><small>“Really helpful service.” · 1 hr ago</small></p><span>★★★★★</span></div>
          </div>
        </article>
      </div>
    </section>
  );
}

function ProfileView({ dark, setDark, setSignOutOpen, notify }: { dark: boolean; setDark: (dark: boolean) => void; setSignOutOpen: (open: boolean) => void; notify: (text: string) => void }) {
  return (
    <section className="profile-page">
      <div className="page-intro profile-intro"><div><span className="eyebrow simple">Your account</span><h1>Your SCTR space</h1><p>Manage your local shopping identity, activity, and preferences.</p></div><button className="secondary-button" onClick={() => notify("Profile editor opened in demo mode")}><Settings size={16} /> Edit profile</button></div>
      <div className="profile-grid">
        <article className="identity-card panel-card"><div className="profile-cover"><span>MEMBER SINCE 2026</span><Sparkles size={24} /></div><div className="avatar profile-avatar">MM<span><Check size={13} /></span></div><div className="identity-copy"><h2>Maverick Medium</h2><p>mediummaverick@gmail.com</p></div><div className="badges"><span>MEMBER</span><span className="verified"><ShieldCheck size={12} /> Verified account</span></div><div className="profile-score"><div><span>Profile strength</span><strong>86%</strong></div><div className="profile-progress"><i /></div><small>Add a profile photo to complete it.</small></div><div className="profile-stats"><div><strong>04</strong><span>Saved items</span></div><div><strong>02</strong><span>Active pickups</span></div><div><strong>12</strong><span>Conversations</span></div></div></article>
        <div className="profile-content">
          <article className="settings-card panel-card"><div className="settings-heading"><div><span className="settings-label">Your activity</span><h2>Everything in one place</h2></div><span className="activity-label">Updated today</span></div>
            <div className="activity-settings">{[[Heart, "Saved products", "4 items you’re keeping an eye on", "4"], [ShoppingBag, "Your pickups", "2 reservations ready to collect", "2"], [Clock3, "Contact history", "Calls, messages and pickups", ""]].map(([Icon, title, subtitle, count]) => { const SettingIcon = Icon as typeof Heart; return <button key={title as string} onClick={() => notify(`${title} opened in demo mode`)}><span className="setting-icon"><SettingIcon size={19} /></span><div><strong>{title as string}</strong><small>{subtitle as string}</small></div>{count ? <span className="setting-count">{count as string}</span> : null}<ChevronRight size={17} /></button>; })}</div>
          </article>
          <article className="appearance-card panel-card"><div><span className="settings-label">Appearance</span><h2>Easy on the eyes</h2><p>Choose the contrast that feels best for your day.</p></div><div className="theme-switch"><button className={!dark ? "active" : ""} onClick={() => setDark(false)}><Sun size={17} /> Light <small>Warm white</small></button><button className={dark ? "active" : ""} onClick={() => setDark(true)}><Moon size={17} /> Dark <small>True black</small></button></div></article>
          <article className="session-card panel-card"><div><span className="settings-label">Session</span><h2>Signed in on this device</h2><p>Manage access to your account.</p></div><button className="signout-row" onClick={() => setSignOutOpen(true)}><span className="setting-icon"><User size={19} /></span><div><strong>Sign out</strong><small>Sign out from this device</small></div><ChevronRight size={17} /></button></article>
        </div>
      </div>
    </section>
  );
}
