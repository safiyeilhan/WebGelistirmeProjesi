import {
  Heart,
  Pencil,
  Trash2,
  Music2,
  Star,
  Clock,
  Calendar,
  Disc,
} from "lucide-react";
import { formatTrackDate, GENRE_STYLES } from "../Interfaces/trackData";

const DEFAULT_GENRE_STYLE =
  "from-violet-500/20 to-fuchsia-500/10 text-violet-200 border-violet-400/30";

export default function TrackList({
  tracks,
  editingTrackId,
  onToggleFavorite,
  onRateTrack,
  onEditTrack,
  onRequestDeleteTrack,
}) {
  if (tracks.length === 0) {
    return (
      <div className="rounded-2xl bg-[#110f24]/80 border border-dashed border-white/15 p-12 text-center backdrop-blur-md">
        <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-400/20 flex items-center justify-center mx-auto mb-3.5">
          <Music2 className="w-6 h-6 text-violet-300" />
        </div>
        <h3 className="text-base font-semibold text-white">
          Gosterilecek sarki bulunamadi
        </h3>
        <p className="text-sm text-slate-400 mt-1 max-w-md mx-auto">
          Arama kelimesini veya filtreleri degistirebilir ya da sol panelden yeni parca ekleyebilirsin.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {tracks.map((track) => {
        const isEditing = editingTrackId === track.id;
        const genreBadgeClass = GENRE_STYLES[track.genre] || DEFAULT_GENRE_STYLE;
        const displayDate = formatTrackDate(track.addedDate || track.createdAt);

        return (
          <article
            key={track.id}
            className={`group rounded-2xl p-4 border transition flex flex-col justify-between gap-4 shadow-xl backdrop-blur-md ${
              isEditing
                ? "bg-gradient-to-b from-violet-950/60 to-[#110f24]/95 border-violet-400/70"
                : "bg-[#110f24]/90 border-white/10 hover:border-violet-400/35"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-medium px-2.5 py-1 rounded-full bg-gradient-to-r border ${genreBadgeClass}`}
                >
                  {track.genre}
                </span>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(track.id)}
                  title={
                    track.isFavorite ? "Favorilerden cikar" : "Favorilere ekle"
                  }
                  className={`p-2 rounded-xl border transition cursor-pointer ${
                    track.isFavorite
                      ? "bg-rose-500/15 border-rose-400/40 text-rose-400"
                      : "bg-[#090814]/70 border-white/10 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      track.isFavorite ? "fill-rose-500 text-rose-500" : ""
                    }`}
                  />
                </button>
              </div>

              <div>
                <h3 className="text-base font-bold text-white truncate group-hover:text-violet-200 transition">
                  {track.title}
                </h3>
                <p className="text-sm font-medium text-slate-300 truncate mt-0.5">
                  {track.artist}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-slate-400 truncate mt-1.5">
                  <Disc className="w-3.5 h-3.5 text-violet-400/70 shrink-0" />
                  <span className="truncate">{track.album}</span>
                </p>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const filled = starValue <= Number(track.rating);
                    return (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => onRateTrack(track.id, starValue)}
                        title={`${starValue} yildiz ver`}
                        className="p-0.5 transition cursor-pointer"
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            filled
                              ? "fill-amber-400 text-amber-400"
                              : "text-slate-600 hover:text-amber-300/70"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-medium text-amber-400/90">
                  {track.rating}/5
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/10">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-cyan-400/70" />
                  {track.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-violet-400/70" />
                  {displayDate}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEditTrack(track)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-[#090814]/80 hover:bg-violet-500/20 text-slate-200 border border-white/10 hover:border-violet-400/40 transition cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5 text-violet-300" />
                  <span>Duzenle</span>
                </button>

                <button
                  type="button"
                  onClick={() => onRequestDeleteTrack(track)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 transition cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Sil</span>
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}