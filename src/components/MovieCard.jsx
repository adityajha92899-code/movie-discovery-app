import { memo } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite, selectIsFavorite } from "../redux/favoritesSlice";
import { IMG_W500 } from "../utils/constants";

const PLACEHOLDER = "https://via.placeholder.com/500x750/1a1a2e/ffffff?text=No+Image";

function MovieCard({ movie }) {
  const dispatch    = useDispatch();
  const isFavorite  = useSelector(selectIsFavorite(movie.id));
  const rating      = movie.vote_average?.toFixed(1);
  const year        = movie.release_date?.slice(0, 4);
  const poster      = movie.poster_path ? `${IMG_W500}${movie.poster_path}` : PLACEHOLDER;

  const toggleFav = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite) dispatch(removeFavorite(movie.id));
    else dispatch(addFavorite(movie));
  };

  const ratingColor = rating >= 7 ? "text-green-400" : rating >= 5 ? "text-yellow-400" : "text-red-400";

  return (
    <Link to={`/movie/${movie.id}`} className="card group block animate-fade-in">
      {/* Poster */}
      <div className="relative overflow-hidden aspect-[2/3]">
        <img
          src={poster}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Favorite Button */}
        <button
          onClick={toggleFav}
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 backdrop-blur-sm border border-zinc-700 hover:border-brand-500 transition-all duration-200 text-base hover:scale-110"
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>

        {/* Rating Badge */}
        <div className="absolute top-3 left-3">
          <span className={`badge bg-black/70 backdrop-blur-sm border border-zinc-700 ${ratingColor}`}>
            ⭐ {rating || "N/A"}
          </span>
        </div>

        {/* Hover CTA */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <span className="block text-center text-xs font-semibold bg-brand-500 text-white py-1.5 rounded-lg">
            View Details →
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-zinc-100 truncate leading-snug">{movie.title}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-zinc-500">{year || "—"}</span>
          <span className="text-xs text-zinc-500">
            {movie.vote_count > 1000
              ? `${(movie.vote_count / 1000).toFixed(1)}k votes`
              : `${movie.vote_count} votes`}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default memo(MovieCard);
