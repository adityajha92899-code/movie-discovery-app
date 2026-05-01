export const TMDB_BASE   = "https://api.themoviedb.org/3";
export const IMAGE_BASE  = "https://image.tmdb.org/t/p";
export const IMG_W500    = `${IMAGE_BASE}/w500`;
export const IMG_ORIG    = `${IMAGE_BASE}/original`;
export const IMG_W200    = `${IMAGE_BASE}/w200`;

export const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export const GENRES = [
  { id: 28,    name: "Action"      },
  { id: 12,    name: "Adventure"   },
  { id: 16,    name: "Animation"   },
  { id: 35,    name: "Comedy"      },
  { id: 80,    name: "Crime"       },
  { id: 99,    name: "Documentary" },
  { id: 18,    name: "Drama"       },
  { id: 14,    name: "Fantasy"     },
  { id: 27,    name: "Horror"      },
  { id: 9648,  name: "Mystery"     },
  { id: 10749, name: "Romance"     },
  { id: 878,   name: "Sci-Fi"      },
  { id: 53,    name: "Thriller"    },
];

export const SORT_OPTIONS = [
  { value: "popularity.desc",    label: "Most Popular"   },
  { value: "vote_average.desc",  label: "Top Rated"      },
  { value: "release_date.desc",  label: "Newest First"   },
  { value: "release_date.asc",   label: "Oldest First"   },
];
