import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { MovieGridSkeleton } from "../components/Skeleton";
import { getTrending, getPopular, getTopRated, getUpcoming } from "../utils/api";
import { IMG_ORIG } from "../utils/constants";

const TABS = ["Trending", "Popular", "Top Rated", "Upcoming"];

export default function Home() {
  const [activeTab,   setActiveTab]   = useState("Trending");
  const [movies,      setMovies]      = useState([]);
  const [hero,        setHero]        = useState(null);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState(null);

  const fetchMovies = useCallback(async (tab) => {
    setLoading(true);
    setError(null);
    try {
      let res;
      if (tab === "Trending")   res = await getTrending();
      else if (tab === "Popular")   res = await getPopular();
      else if (tab === "Top Rated") res = await getTopRated();
      else                          res = await getUpcoming();
      setMovies(res.data.results);
      if (tab === "Trending") setHero(res.data.results[0]);
    } catch {
      setError("Failed to load movies. Check your API key.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchMovies(activeTab); }, [activeTab, fetchMovies]);

  return (
    <main className="min-h-screen bg-zinc-950">
      {/* HERO */}
      {hero && (
        <section className="relative h-[80vh] flex items-end overflow-hidden">
          <img
            src={`${IMG_ORIG}${hero.backdrop_path}`}
            alt={hero.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-transparent" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pb-16 animate-slide-up">
            <span className="badge bg-brand-500/20 text-brand-400 border border-brand-500/30 mb-3 inline-block">
              🔥 Trending This Week
            </span>
            <h1 className="font-display text-5xl sm:text-7xl text-white mb-3 leading-none">
              {hero.title}
            </h1>
            <p className="text-zinc-300 text-base max-w-xl mb-6 line-clamp-2">{hero.overview}</p>
            <div className="flex gap-3 flex-wrap">
              <Link to={`/movie/${hero.id}`} className="btn-primary">
                🎬 View Details
              </Link>
              <span className="btn-ghost pointer-events-none">
                ⭐ {hero.vote_average?.toFixed(1)} · {hero.release_date?.slice(0, 4)}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* TABS + GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === tab
                  ? "bg-brand-500 text-white"
                  : "bg-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">⚠️</p>
            <p className="text-zinc-400 mb-4">{error}</p>
            <button onClick={() => fetchMovies(activeTab)} className="btn-primary">Retry</button>
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <MovieGridSkeleton count={18} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}

        {/* Discover CTA */}
        {!loading && !error && (
          <div className="mt-12 text-center">
            <Link to="/search" className="btn-ghost text-base px-8 py-3">
              Explore All Movies →
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
