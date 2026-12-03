export const GENRE_OPTIONS = [
  "Rap",
  "Hip-Hop",
  "Pop",
  "Rock",
  "Turkce Alternatif",
  "Elektronik",
  "Jazz",
  "R&B",
  "Klasik",
  "Akustik",
];

export const GENRE_STYLES = {
  Pop: "from-pink-500/20 to-rose-500/10 text-pink-300 border-pink-500/30",
  Rock: "from-amber-500/20 to-orange-500/10 text-amber-300 border-amber-500/30",
  Jazz: "from-sky-500/20 to-cyan-500/10 text-sky-300 border-sky-500/30",
  "Hip-Hop":
    "from-purple-500/20 to-fuchsia-500/10 text-purple-300 border-purple-500/30",
  Elektronik:
    "from-indigo-500/20 to-violet-500/10 text-indigo-300 border-indigo-500/30",
  Klasik:
    "from-emerald-500/20 to-teal-500/10 text-emerald-300 border-emerald-500/30",
  "Turkce Alternatif":
    "from-red-500/20 to-rose-500/10 text-red-300 border-red-500/30",
};

export function formatTrackDate(value) {
  const date = value ? new Date(value) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toLocaleDateString("tr-TR");
  }
  return date.toLocaleDateString("tr-TR");
}

export function normalizeDuration(input = "03:30") {
  const raw = String(input).trim();
  if (!raw) return "03:30";

  if (/^\d+$/.test(raw)) {
    const totalSec = Math.max(1, Number(raw));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  const match = raw.match(/^(\d{1,3}):(\d{1,2})$/);
  if (match) {
    let mins = Number(match[1]);
    let secs = Number(match[2]);
    if (secs >= 60) {
      mins += Math.floor(secs / 60);
      secs = secs % 60;
    }
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  return "03:30";
}

export function durationToSeconds(durationStr = "00:00") {
  const normalized = normalizeDuration(durationStr);
  const [mins, secs] = normalized.split(":").map(Number);
  return mins * 60 + secs;
}

export const createTrack = ({
  id = Date.now().toString(),
  title = "",
  artist = "",
  album = "",
  genre = "Pop",
  duration = "03:30",
  rating = 5,
  isFavorite = false,
  createdAt = Date.now(),
  addedDate = new Date().toISOString(),
}) => ({
  id,
  title,
  artist,
  album,
  genre,
  duration: normalizeDuration(duration),
  rating: Math.min(5, Math.max(1, Number(rating) || 5)),
  isFavorite: Boolean(isFavorite),
  createdAt,
  addedDate,
});

export const INITIAL_TRACKS = [
  {
    id: "1",
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    genre: "Elektronik",
    duration: "04:03",
    rating: 5,
    isFavorite: true,
    createdAt: 1730000001000,
    addedDate: "2026-11-12T10:00:00.000Z",
  },
  {
    id: "2",
    title: "Senden Daha Guzel",
    artist: "Duman",
    album: "Darmaduman",
    genre: "Turkce Alternatif",
    duration: "03:46",
    rating: 5,
    isFavorite: true,
    createdAt: 1730000002000,
    addedDate: "2026-11-18T14:30:00.000Z",
  },
  {
    id: "3",
    title: "Take Five",
    artist: "The Dave Brubeck Quartet",
    album: "Time Out",
    genre: "Jazz",
    duration: "05:24",
    rating: 4,
    isFavorite: false,
    createdAt: 1730000003000,
    addedDate: "2026-11-24T09:15:00.000Z",
  },
  {
    id: "4",
    title: "Do I Wanna Know?",
    artist: "Arctic Monkeys",
    album: "AM",
    genre: "Rock",
    duration: "04:32",
    rating: 5,
    isFavorite: false,
    createdAt: 1730000004000,
    addedDate: "2026-12-01T18:45:00.000Z",
  },
];