import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ContentRow from "./components/ContentRow";

const trendingNow = [
  { title: "The Crown", color: "bg-gradient-to-br from-purple-600 to-blue-600" },
  { title: "Breaking Bad", color: "bg-gradient-to-br from-green-600 to-teal-600" },
  { title: "The Witcher", color: "bg-gradient-to-br from-gray-700 to-gray-900" },
  { title: "Money Heist", color: "bg-gradient-to-br from-red-600 to-pink-600" },
  { title: "Dark", color: "bg-gradient-to-br from-yellow-600 to-orange-600" },
  { title: "Ozark", color: "bg-gradient-to-br from-blue-800 to-indigo-900" },
];

const popularOnNetflix = [
  { title: "Wednesday", color: "bg-gradient-to-br from-purple-900 to-black" },
  { title: "The Night Agent", color: "bg-gradient-to-br from-blue-900 to-gray-900" },
  { title: "Ginny & Georgia", color: "bg-gradient-to-br from-pink-600 to-rose-600" },
  { title: "You", color: "bg-gradient-to-br from-red-700 to-orange-700" },
  { title: "Outer Banks", color: "bg-gradient-to-br from-cyan-600 to-blue-700" },
  { title: "The Diplomat", color: "bg-gradient-to-br from-emerald-700 to-teal-800" },
];

const topRated = [
  { title: "Better Call Saul", color: "bg-gradient-to-br from-amber-600 to-yellow-700" },
  { title: "Narcos", color: "bg-gradient-to-br from-green-800 to-emerald-900" },
  { title: "Peaky Blinders", color: "bg-gradient-to-br from-slate-700 to-gray-900" },
  { title: "Black Mirror", color: "bg-gradient-to-br from-indigo-900 to-purple-900" },
  { title: "The Queen's Gambit", color: "bg-gradient-to-br from-red-900 to-rose-900" },
  { title: "Mindhunter", color: "bg-gradient-to-br from-gray-800 to-zinc-900" },
];

const newReleases = [
  { title: "The Fall of the House of Usher", color: "bg-gradient-to-br from-violet-900 to-purple-900" },
  { title: "Gen V", color: "bg-gradient-to-br from-red-600 to-orange-600" },
  { title: "Loki Season 2", color: "bg-gradient-to-br from-green-700 to-emerald-800" },
  { title: "The Morning Show", color: "bg-gradient-to-br from-blue-600 to-cyan-600" },
  { title: "Ahsoka", color: "bg-gradient-to-br from-orange-700 to-red-700" },
  { title: "The Wheel of Time", color: "bg-gradient-to-br from-purple-700 to-pink-700" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <div className="space-y-12 pb-20">
        <ContentRow title="Trending Now" movies={trendingNow} />
        <ContentRow title="Popular on Netflix" movies={popularOnNetflix} />
        <ContentRow title="Top Rated" movies={topRated} />
        <ContentRow title="New Releases" movies={newReleases} />
      </div>
    </div>
  );
}
