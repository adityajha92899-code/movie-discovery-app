import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../redux/moviesSlice";
import { GENRES, SORT_OPTIONS } from "../utils/constants";

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 30 }, (_, i) => currentYear - i);

export default function FilterBar() {
  const dispatch = useDispatch();
  const filters  = useSelector((s) => s.movies.filters);

  const update = (key, value) => dispatch(setFilters({ [key]: value }));

  return (
    <div className="flex flex-wrap gap-3 items-center">
      {/* Genre */}
      <select
        value={filters.genre}
        onChange={(e) => update("genre", e.target.value)}
        className="input w-auto min-w-[130px] text-sm cursor-pointer"
      >
        <option value="">All Genres</option>
        {GENRES.map((g) => (
          <option key={g.id} value={g.id}>{g.name}</option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={filters.sort}
        onChange={(e) => update("sort", e.target.value)}
        className="input w-auto min-w-[150px] text-sm cursor-pointer"
      >
        {SORT_OPTIONS.map((s) => (
          <option key={s.value} value={s.value}>{s.label}</option>
        ))}
      </select>

      {/* Year */}
      <select
        value={filters.year}
        onChange={(e) => update("year", e.target.value)}
        className="input w-auto min-w-[110px] text-sm cursor-pointer"
      >
        <option value="">Any Year</option>
        {YEARS.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      {/* Clear */}
      {(filters.genre || filters.year || filters.sort !== "popularity.desc") && (
        <button
          onClick={() => dispatch(setFilters({ genre: "", sort: "popularity.desc", year: "" }))}
          className="text-xs text-brand-400 hover:text-brand-300 font-medium transition-colors"
        >
          ✕ Clear Filters
        </button>
      )}
    </div>
  );
}
