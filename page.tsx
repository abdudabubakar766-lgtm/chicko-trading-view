"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  Bell,
  Bitcoin,
  CandlestickChart,
  ChevronDown,
  CircleHelp,
  Globe2,
  Menu,
  Search,
  Settings2,
  Star,
  TrendingDown,
  TrendingUp,
  Wallet,
  X,
} from "lucide-react";

type Market = "Forex" | "Crypto" | "Indices" | "Commodities";

const marketRows: Record<Market, { symbol: string; name: string; price: string; change: string; up: boolean }[]> = {
  Forex: [
    { symbol: "EURUSD", name: "Euro / US Dollar", price: "1.08425", change: "+0.24%", up: true },
    { symbol: "GBPUSD", name: "British Pound / US Dollar", price: "1.27180", change: "+0.18%", up: true },
    { symbol: "USDJPY", name: "US Dollar / Japanese Yen", price: "149.820", change: "-0.31%", up: false },
    { symbol: "AUDUSD", name: "Australian Dollar / US Dollar", price: "0.65840", change: "+0.12%", up: true },
    { symbol: "USDCAD", name: "US Dollar / Canadian Dollar", price: "1.35620", change: "-0.08%", up: false },
    { symbol: "USDCHF", name: "US Dollar / Swiss Franc", price: "0.88210", change: "+0.05%", up: true },
  ],
  Crypto: [
    { symbol: "BTCUSD", name: "Bitcoin / US Dollar", price: "67,420.00", change: "+1.42%", up: true },
    { symbol: "ETHUSD", name: "Ethereum / US Dollar", price: "3,520.40", change: "+0.86%", up: true },
    { symbol: "SOLUSD", name: "Solana / US Dollar", price: "142.80", change: "-0.52%", up: false },
    { symbol: "XRPUSD", name: "XRP / US Dollar", price: "0.6240", change: "+0.31%", up: true },
  ],
  Indices: [
    { symbol: "NAS100", name: "US Tech 100", price: "18,240.5", change: "+0.44%", up: true },
    { symbol: "US30", name: "Dow Jones 30", price: "38,720.0", change: "-0.12%", up: false },
    { symbol: "SPX500", name: "S&P 500", price: "5,120.8", change: "+0.28%", up: true },
    { symbol: "GER40", name: "Germany 40", price: "18,110.2", change: "+0.16%", up: true },
  ],
  Commodities: [
    { symbol: "XAUUSD", name: "Gold / US Dollar", price: "2,165.40", change: "+0.37%", up: true },
    { symbol: "XAGUSD", name: "Silver / US Dollar", price: "24.82", change: "-0.14%", up: false },
    { symbol: "USOIL", name: "WTI Crude Oil", price: "78.40", change: "+0.22%", up: true },
    { symbol: "UKOIL", name: "Brent Crude Oil", price: "82.15", change: "+0.19%", up: true },
  ],
};

const navItems = ["Overview", "Markets", "Chart", "Forex", "Crypto", "Indices", "Gold"];

export default function Home() {
  const [activeMarket, setActiveMarket] = useState<Market>("Forex");
  const [activeNav, setActiveNav] = useState("Overview");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(["EURUSD", "XAUUSD"]);

  const rows = useMemo(
    () => marketRows[activeMarket].filter((row) =>
      `${row.symbol} ${row.name}`.toLowerCase().includes(search.toLowerCase())
    ),
    [activeMarket, search]
  );

  function toggleFavorite(symbol: string) {
    setFavorites((current) =>
      current.includes(symbol) ? current.filter((item) => item !== symbol) : [...current, symbol]
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
        <a className="brand" href="#" aria-label="Chicko Trading View home">
          <span className="brand-mark"><CandlestickChart size={23} strokeWidth={2.2} /></span>
          <span>CHICKO<span className="brand-light">TRADING VIEW</span></span>
        </a>
        <div className="top-search">
          <Search size={16} />
          <input aria-label="Search markets" placeholder="Search markets, symbols..." value={search} onChange={(e) => setSearch(e.target.value)} />
          <kbd>⌘ K</kbd>
        </div>
        <div className="top-actions">
          <button className="icon-button" aria-label="Notifications"><Bell size={18} /></button>
          <button className="help-button"><CircleHelp size={17} /> Help</button>
          <button className="sign-in">Sign in</button>
        </div>
      </header>

      <div className="workspace">
        <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
          <div className="sidebar-label">WORKSPACE</div>
          <nav>
            {navItems.map((item) => (
              <button key={item} className={`nav-item ${activeNav === item ? "active" : ""}`} onClick={() => { setActiveNav(item); setMobileMenu(false); }}>
                <span className="nav-dot" />{item}
                {item === "Chart" && <span className="nav-tag">PRO</span>}
              </button>
            ))}
          </nav>
          <div className="sidebar-divider" />
          <div className="sidebar-label">PERSONAL</div>
          <button className="nav-item"><Star size={16} /> My watchlist</button>
          <button className="nav-item"><Wallet size={16} /> Portfolio</button>
          <button className="nav-item"><Settings2 size={16} /> Settings</button>
          <div className="sidebar-bottom">
            <div className="market-status"><span className="status-pulse" /> Markets overview</div>
            <p>Explore global markets from one place.</p>
            <button className="upgrade-button">Explore features <span>→</span></button>
          </div>
        </aside>

        <section className="main-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><Globe2 size={14} /> GLOBAL FINANCIAL MARKETS</div>
              <h1>Market overview</h1>
              <p className="subheading">Your markets. Your analysis. One trading workspace.</p>
            </div>
            <button className="customize-button"><Settings2 size={16} /> Customize</button>
          </div>

          <div className="welcome-strip">
            <div className="welcome-icon"><Activity size={20} /></div>
            <div><strong>Welcome to CHICKO TRADING VIEW</strong><p>Your market analysis workspace is taking shape. Market figures shown here are sample interface data, not live quotes.</p></div>
            <span className="preview-pill">PREVIEW</span>
          </div>

          <div className="section-heading">
            <div><h2>Explore markets</h2><p>Browse instruments across major asset classes.</p></div>
            <button className="text-button">View all markets <span>→</span></button>
          </div>

          <div className="market-tabs" role="tablist" aria-label="Market category">
            {(["Forex", "Crypto", "Indices", "Commodities"] as Market[]).map((market) => (
              <button key={market} role="tab" aria-selected={activeMarket === market} className={`market-tab ${activeMarket === market ? "selected" : ""}`} onClick={() => setActiveMarket(market)}>
                {market === "Crypto" ? <Bitcoin size={16} /> : market === "Forex" ? <Globe2 size={16} /> : market === "Indices" ? <Activity size={16} /> : <Wallet size={16} />}
                {market}
              </button>
            ))}
          </div>

          <div className="content-grid">
            <section className="panel watchlist-panel">
              <div className="panel-heading"><div><h3>{activeMarket} watchlist</h3><p>Sample prices for layout preview</p></div><button className="more-button">•••</button></div>
              <div className="table-head"><span>INSTRUMENT</span><span>LAST PRICE</span><span>24H CHANGE</span><span /></div>
              <div className="market-list">
                {rows.map((row) => (
                  <div className="market-row" key={row.symbol}>
                    <div className="instrument"><span className="instrument-icon">{row.symbol.slice(0, 1)}</span><div><strong>{row.symbol}</strong><small>{row.name}</small></div></div>
                    <strong className="price">{row.price}</strong>
                    <span className={`change ${row.up ? "positive" : "negative"}`}>{row.up ? <TrendingUp size={13} /> : <TrendingDown size={13} />}{row.change}</span>
                    <button className={`favorite-button ${favorites.includes(row.symbol) ? "favorited" : ""}`} aria-label={`Toggle ${row.symbol} favorite`} onClick={() => toggleFavorite(row.symbol)}><Star size={16} fill={favorites.includes(row.symbol) ? "currentColor" : "none"} /></button>
                  </div>
                ))}
                {rows.length === 0 && <div className="empty-state">No instruments match your search.</div>}
              </div>
              <div className="panel-footer"><span>Showing sample instruments</span><button className="text-button">Open screener →</button></div>
            </section>

            <section className="panel chart-panel">
              <div className="panel-heading"><div><h3>Market chart</h3><p>Chart preview · XAUUSD</p></div><button className="chart-symbol">XAUUSD <ChevronDown size={14} /></button></div>
              <div className="chart-meta"><div><strong>Gold / US Dollar</strong><span className="chart-price">2,165.40 <em>+0.37%</em></span></div><span className="sample-label">SAMPLE</span></div>
              <div className="chart-area">
                <div className="chart-grid-lines"><i /><i /><i /><i /><i /></div>
                <svg viewBox="0 0 520 220" preserveAspectRatio="none" role="img" aria-label="Illustrative sample gold price line chart">
                  <defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#21c78a" stopOpacity=".22" /><stop offset="100%" stopColor="#21c78a" stopOpacity="0" /></linearGradient></defs>
                  <path d="M0 174 L22 166 L42 174 L62 142 L83 151 L104 129 L124 140 L145 112 L165 126 L186 96 L207 108 L228 86 L248 101 L269 72 L290 88 L311 61 L331 77 L352 54 L373 69 L394 39 L414 54 L435 31 L456 45 L477 20 L498 28 L520 12 L520 220 L0 220 Z" fill="url(#chartFill)" />
                  <polyline points="0,174 22,166 42,174 62,142 83,151 104,129 124,140 145,112 165,126 186,96 207,108 228,86 248,101 269,72 290,88 311,61 331,77 352,54 373,69 394,39 414,54 435,31 456,45 477,20 498,28 520,12" fill="none" stroke="#24c78b" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="chart-y-labels"><span>2,180</span><span>2,170</span><span>2,160</span><span>2,150</span><span>2,140</span></div>
              </div>
              <div className="timeframes"><button>1m</button><button>5m</button><button>15m</button><button>1H</button><button className="time-active">4H</button><button>1D</button><button>1W</button></div>
              <div className="chart-note">Illustrative chart only. Live data and advanced chart tools will be connected in a later step.</div>
            </section>
          </div>

          <div className="bottom-grid">
            <section className="panel feature-card"><div className="feature-icon purple"><CandlestickChart size={19} /></div><div><h3>Advanced charting</h3><p>Plan to add candlesticks, indicators and drawing tools.</p></div><span className="coming-soon">COMING SOON</span></section>
            <section className="panel feature-card"><div className="feature-icon blue"><Activity size={19} /></div><div><h3>Market screener</h3><p>Discover instruments by movement and performance.</p></div><span className="coming-soon">COMING SOON</span></section>
            <section className="panel feature-card"><div className="feature-icon gold"><Bell size={19} /></div><div><h3>Price alerts</h3><p>Plan alerts when an instrument reaches your level.</p></div><span className="coming-soon">COMING SOON</span></section>
          </div>
          <footer className="footer"><span>© 2026 CHICKO TRADING VIEW</span><span>Market analysis workspace · Not investment advice</span></footer>
        </section>
      </div>
    </main>
  );
}
