import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleDarkMode, initDarkMode } from "../redux/uiSlice";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const location   = useLocation();
  const { user, logout } = useAuth();
  const darkMode   = useSelector((s) => s.ui.darkMode);
  const favCount   = useSelector((s) => s.favorites.items.length);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search,   setSearch]   = useState("");

  useEffect(() => { dispatch(initDarkMode()); }, [dispatch]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${encodeURIComponent(search.trim())}`);
      setSearch("");
    }
  };

  const navLinks = [
    { to: "/",          label: "Home"      },
    { to: "/search",    label: "Discover"  },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/favorites", label: `Favorites ${favCount > 0 ? `(${favCount})` : ""}` },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800/60 shadow-xl" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="text-brand-500 text-2xl">🎬</span>
          <span className="font-display text-2xl tracking-widest text-white">AJ CINEMA </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                location.pathname === link.to
                  ? "text-brand-400 bg-brand-500/10"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search + Actions */}
        <div className="flex items-center gap-3">
          {/* Search bar */}
          <form onSubmit={handleSearch} className="hidden sm:flex items-center">
            <div className="relative">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search movies..."
                className="input w-48 lg:w-64 pl-9 pr-4 py-2 text-sm"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-sm">🔍</span>
            </div>
          </form>

          {/* Dark mode */}
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors text-lg"
            title="Toggle dark mode"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Auth */}
          {user ? (
            <div className="flex items-center gap-2">
              <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full border border-zinc-700" />
              <button onClick={logout} className="hidden md:block text-xs text-zinc-400 hover:text-red-400 transition-colors">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary text-sm hidden md:block">Sign In</Link>
          )}

          {/* Hamburger */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg bg-zinc-800"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`block w-5 h-0.5 bg-zinc-300 transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-5 h-0.5 bg-zinc-300 transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-5 h-0.5 bg-zinc-300 transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-zinc-900 border-b border-zinc-800 px-4 py-4 space-y-2 animate-fade-in">
          <form onSubmit={handleSearch} className="flex gap-2 mb-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search movies..."
              className="input flex-1"
            />
            <button type="submit" className="btn-primary">Go</button>
          </form>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:bg-zinc-800"
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <button onClick={() => { logout(); setMenuOpen(false); }} className="block w-full text-left px-4 py-2.5 text-sm text-red-400">
              Logout ({user.name})
            </button>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)} className="block px-4 py-2.5 text-sm text-brand-400">
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
