import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Info,
  AlertTriangle,
  X,
  User,
  Heart,
  Star,
  Calendar,
  ArrowLeft,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import TrackForm from "../Components/TrackForm";
import TrackList from "../Components/TrackList";
import {
  durationToSeconds,
  formatTrackDate,
  INITIAL_TRACKS,
} from "../Interfaces/trackData";

const STORAGE_KEY = "tunevault_tracks_v1";

export default function HomePage() {
  const [tracks, setTracks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // Bozuk localStorage verisi varsa baslangic verilerine don
    }
    return INITIAL_TRACKS;
  });

  const [activeView, setActiveView] = useState("all");
  const [editingTrack, setEditingTrack] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Tumu");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState("newest");
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tracks));
    } catch {
      // Depolama kotasi asilirsa sessizce gec
    }
  }, [tracks]);

  const handleSaveTrack = (trackData, isEditing) => {
    if (isEditing) {
      setTracks((prev) =>
        prev.map((item) => (item.id === trackData.id ? trackData : item))
      );
      setEditingTrack(null);
      showToast(`"${trackData.title}" guncellendi.`);
    } else {
      setTracks((prev) => [trackData, ...prev]);
      showToast(`"${trackData.title}" arsivine eklendi.`);
    }
  };

  const handleRequestDeleteTrack = (track) => {
    setConfirmModal({ type: "single", track });
  };

  const handleRequestClearAll = () => {
    setConfirmModal({ type: "all" });
  };

  const handleConfirmAction = () => {
    if (!confirmModal) return;

    if (confirmModal.type === "single" && confirmModal.track) {
      const target = confirmModal.track;
      setTracks((prev) => prev.filter((item) => item.id !== target.id));
      if (editingTrack?.id === target.id) {
        setEditingTrack(null);
      }
      showToast(`"${target.title}" arsivden silindi.`, "info");
    } else if (confirmModal.type === "all") {
      setTracks([]);
      setEditingTrack(null);
      showToast("Tum arsiv temizlendi.", "info");
    }

    setConfirmModal(null);
  };

  const handleToggleFavorite = (id) => {
    setTracks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const handleRateTrack = (id, rating) => {
    setTracks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, rating } : item))
    );
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedGenre("Tumu");
    setOnlyFavorites(false);
    setSortBy("newest");
  };

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedGenre !== "Tumu" ||
    onlyFavorites ||
    sortBy !== "newest";

  const filteredAndSortedTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = tracks.filter((track) => {
      const matchesGenre =
        selectedGenre === "Tumu" || track.genre === selectedGenre;
      const matchesFavorite = !onlyFavorites || track.isFavorite;
      const matchesQuery =
        !q ||
        track.title.toLowerCase().includes(q) ||
        track.artist.toLowerCase().includes(q) ||
        track.album.toLowerCase().includes(q) ||
        track.genre.toLowerCase().includes(q);

      return matchesGenre && matchesFavorite && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === "rating-desc") {
      sorted.sort((a, b) => Number(b.rating) - Number(a.rating));
    } else if (sortBy === "duration-desc") {
      sorted.sort(
        (a, b) => durationToSeconds(b.duration) - durationToSeconds(a.duration)
      );
    } else if (sortBy === "duration-asc") {
      sorted.sort(
        (a, b) => durationToSeconds(a.duration) - durationToSeconds(b.duration)
      );
    } else if (sortBy === "title-asc") {
      sorted.sort((a, b) => a.title.localeCompare(b.title, "tr"));
    } else if (sortBy === "artist-asc") {
      sorted.sort((a, b) => a.artist.localeCompare(b.artist, "tr"));
    } else {
      sorted.sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0));
    }

    return sorted;
  }, [tracks, searchQuery, selectedGenre, onlyFavorites, sortBy]);

  const favoriteCount = useMemo(
    () => tracks.filter((track) => track.isFavorite).length,
    [tracks]
  );

  const averageRating = useMemo(() => {
    if (tracks.length === 0) return "0.00";
    const sum = tracks.reduce((acc, item) => acc + Number(item.rating || 0), 0);
    return (sum / tracks.length).toFixed(2);
  }, [tracks]);

  const latestAddedDateText = useMemo(() => {
    if (tracks.length === 0) return formatTrackDate(new Date());
    const latestTrack = [...tracks].sort(
      (a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0)
    )[0];
    return formatTrackDate(latestTrack.addedDate || latestTrack.createdAt);
  }, [tracks]);

  return (
    <div className="relative min-h-screen bg-[#070611] text-slate-100 overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-32 left-1/4 w-96 h-96 rounded-full bg-violet-600/15 blur-3xl" />
        <div className="absolute top-1/3 right-1/6 w-96 h-96 rounded-full bg-fuchsia-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative z-10">
        <Navbar
          totalCount={tracks.length}
          favoriteCount={favoriteCount}
          averageRating={averageRating}
          activeView={activeView}
          onSelectView={setActiveView}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedGenre={selectedGenre}
          onGenreChange={setSelectedGenre}
          onlyFavorites={onlyFavorites}
          onToggleFavorites={() => setOnlyFavorites((prev) => !prev)}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={handleResetFilters}
          onRequestClearAll={handleRequestClearAll}
          hasActiveFilters={hasActiveFilters}
        />

        {toast && (
          <div className="max-w-6xl mx-auto px-4 pt-4">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-medium border shadow-lg backdrop-blur-md ${
                toast.type === "info"
                  ? "bg-[#110f24]/90 border-white/15 text-slate-200"
                  : "bg-emerald-950/75 border-emerald-400/35 text-emerald-200"
              }`}
            >
              {toast.type === "info" ? (
                <Info className="w-4 h-4 text-violet-300" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              )}
              <span>{toast.message}</span>
            </div>
          </div>
        )}

        <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-40">
            <TrackForm
              editingTrack={editingTrack}
              onSaveTrack={handleSaveTrack}
              onCancelEdit={() => setEditingTrack(null)}
            />
          </div>

          <div className="lg:col-span-8 space-y-4">
            {activeView === "profile" && (
              <div className="rounded-2xl bg-gradient-to-r from-violet-950/55 via-[#110f24]/95 to-fuchsia-950/40 border border-violet-400/30 p-4 flex flex-wrap items-center justify-between gap-3 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-400/35 flex items-center justify-center text-violet-200">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-bold text-white">
                        Profilim - Tum Arsiv
                      </h2>
                      <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-200 border border-rose-400/25">
                        <Heart className="w-3 h-3" />
                        {favoriteCount} Favorilerim
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-200 border border-amber-400/25">
                        <Star className="w-3 h-3" />
                        Ort. {tracks.length > 0 ? `${averageRating}/5` : "-"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-200 border border-violet-400/25">
                        <Calendar className="w-3 h-3" />
                        Son Kayit: {latestAddedDateText}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Arsivindeki tum sarkilar ve eklenme tarihleri goruntuleniyor.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveView("all")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Ana Gorunum</span>
                </button>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-slate-400 px-1">
              <span>
                Gosterilen parca:{" "}
                <strong className="text-slate-200">
                  {filteredAndSortedTracks.length}
                </strong>{" "}
                / {tracks.length}
              </span>
              {editingTrack && (
                <span className="text-violet-300 font-medium">
                  Duzenleniyor: {editingTrack.title}
                </span>
              )}
            </div>

            <TrackList
              tracks={filteredAndSortedTracks}
              editingTrackId={editingTrack?.id}
              onToggleFavorite={handleToggleFavorite}
              onRateTrack={handleRateTrack}
              onEditTrack={(track) => setEditingTrack(track)}
              onRequestDeleteTrack={handleRequestDeleteTrack}
            />
          </div>
        </main>
      </div>

      {confirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-[#120f26] border border-white/15 p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {confirmModal.type === "all"
                      ? "Tum Arsivi Temizle"
                      : "Sarkiyi Sil"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Bu islem geri alinamaz.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              {confirmModal.type === "all"
                ? `Arsivdeki ${tracks.length} kaydin tamamini silmek istedigine emin misin?`
                : `"${confirmModal.track?.title}" (${confirmModal.track?.artist}) sarkisini arsivden silmek istedigine emin misin?`}
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="px-4 py-2 text-xs font-medium rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition cursor-pointer"
              >
                Vazgec
              </button>
              <button
                type="button"
                onClick={handleConfirmAction}
                className="px-4 py-2 text-xs font-semibold rounded-xl bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-950/50 transition cursor-pointer"
              >
                {confirmModal.type === "all" ? "Evet, Tumunu Sil" : "Evet, Sil"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}