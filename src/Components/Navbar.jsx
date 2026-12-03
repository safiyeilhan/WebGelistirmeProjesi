import {
  Disc3,
  Search,
  Heart,
  Trash2,
  ArrowUpDown,
  Star,
  ListMusic,
  Filter,
  User,
} from "lucide-react";
import { GENRE_OPTIONS } from "../Interfaces/trackData";

export default function Navbar({
  totalCount,
  favoriteCount,
  averageRating,
  activeView,
  onSelectView,
  searchQuery,
  onSearchChange,
  selectedGenre,
  onGenreChange,
  onlyFavorites,
  onToggleFavorites,
  sortBy,
  onSortChange,
  onResetFilters,
  onRequestClearAll,
  hasActiveFilters,
}) {
  return (
    <header className="border-b border-violet-500/15 bg-[#090814]/85 backdrop-blur-xl sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 py-4 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => onSelectView("all")}
              className="p-3 rounded-2xl bg-gradient-to-br from-violet-500/25 via-fuchsia-500/15 to-cyan-400/15 text-violet-200 border border-violet-400/30 shadow-lg shadow-violet-950/50 hover:border-violet-300/60 transition cursor-pointer"
              title="Tüm Arşive Dön"
            >
              <Disc3 className="w-7 h-7" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-violet-100 to-fuchsia-200 bg-clip-text text-transparent">
                  TuneVault
                </h1>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-fuchsia-500/15 text-fuchsia-200 border border-fuchsia-400/25">
                  Arşiv v2
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Kişisel müzik arşivi, puanlama ve kalıcı yerel depolama yönetimi
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              type="button"
              onClick={() => onSelectView("all")}
              className={`px-3 py-2 rounded-xl border flex items-center gap-2 text-left transition cursor-pointer ${
                activeView === "all"
                  ? "bg-violet-500/15 border-violet-400/45"
                  : "bg-[#110f24]/90 border-white/10 hover:border-white/20"
              }`}
            >
              <ListMusic className="w-4 h-4 text-violet-400 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-white">
                  {totalCount}
                </div>
                <div className="text-[10px] text-slate-400">Parça</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectView("profile")}
              className={`px-3 py-2 rounded-xl border flex items-center gap-2 text-left transition cursor-pointer ${
                activeView === "profile"
                  ? "bg-rose-500/15 border-rose-400/45"
                  : "bg-[#110f24]/90 border-white/10 hover:border-white/20"
              }`}
            >
              <Heart className="w-4 h-4 text-rose-400 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-white">
                  {favoriteCount}
                </div>
                <div className="text-[10px] text-slate-400">Kaydedilen</div>
              </div>
            </button>

            <div className="px-3 py-2 rounded-xl bg-[#110f24]/90 border border-white/10 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-white">
                  {totalCount > 0 ? `${averageRating}/5` : "-"}
                </div>
                <div className="text-[10px] text-slate-400">Ort. Puan</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onSelectView(activeView === "profile" ? "all" : "profile")
              }
              className={`px-3 py-2.5 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold transition cursor-pointer ${
                activeView === "profile"
                  ? "bg-gradient-to-r from-violet-600/40 to-fuchsia-600/40 border-violet-300/60 text-white shadow-md shadow-violet-950/60"
                  : "bg-[#110f24]/90 hover:bg-violet-500/15 border-white/10 hover:border-violet-400/40 text-slate-100"
              }`}
            >
              <User className="w-4 h-4 text-violet-300 shrink-0" />
              <span>Profilim</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1 border-t border-white/10">
          <div className="relative flex-1 min-w-[210px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Şarkı, sanatçı, albüm veya tür ara..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-xl bg-[#110f24]/90 border border-white/10 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-400 transition"
            />
          </div>

          <div className="relative flex items-center">
            <Filter className="w-3.5 h-3.5 text-violet-300 left-3 absolute pointer-events-none" />
            <select
              value={selectedGenre}
              onChange={(e) => onGenreChange(e.target.value)}
              aria-label="Tür filtresi"
              className="pl-8 pr-3 py-2 text-sm rounded-xl bg-[#110f24]/90 border border-white/10 text-slate-100 focus:outline-none focus:border-violet-400 transition cursor-pointer"
            >
              <option value="Tümü">Tüm Türler</option>
              {GENRE_OPTIONS.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>

          <div className="relative flex items-center">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 left-3 absolute pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              aria-label="Sıralama"
              className="pl-8 pr-3 py-2 text-sm rounded-xl bg-[#110f24]/90 border border-white/10 text-slate-100 focus:outline-none focus:border-violet-400 transition cursor-pointer"
            >
              <option value="newest">En Yeni Eklenen</option>
              <option value="rating-desc">Puana Göre (Yüksek → Düşük)</option>
              <option value="duration-desc">Süre (Uzun → Kısa)</option>
              <option value="duration-asc">Süre (Kısa → Uzun)</option>
              <option value="title-asc">Şarkı Adı (A → Z)</option>
              <option value="artist-asc">Sanatçı Adı (A → Z)</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onToggleFavorites}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm rounded-xl border transition cursor-pointer ${
              onlyFavorites
                ? "bg-rose-500/20 border-rose-400/50 text-rose-200"
                : "bg-[#110f24]/90 border-white/10 text-slate-300 hover:border-violet-400/40"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${
                onlyFavorites ? "fill-rose-400 text-rose-400" : ""
              }`}
            />
            <span>Kaydettiklerim</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-3 py-2 text-xs font-medium rounded-xl bg-violet-500/15 hover:bg-violet-500/25 text-violet-200 border border-violet-400/30 transition cursor-pointer"
            >
              Filtreleri Sıfırla
            </button>
          )}

          {totalCount > 0 && (
            <button
              type="button"
              onClick={onRequestClearAll}
              title="Tüm arşivi temizle"
              className="ml-auto inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/25 transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Tümünü Temizle</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}