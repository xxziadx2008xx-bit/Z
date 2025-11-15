interface MovieCardProps {
  title: string;
  color: string;
}

export default function MovieCard({ title, color }: MovieCardProps) {
  return (
    <div className="group relative min-w-[200px] cursor-pointer transition-transform duration-300 hover:scale-105 md:min-w-[280px]">
      <div
        className={`aspect-video w-full rounded-md ${color}`}
        style={{ minHeight: "150px" }}
      >
        <div className="flex h-full items-center justify-center">
          <span className="text-center text-lg font-semibold text-white/80 md:text-xl">
            {title}
          </span>
        </div>
      </div>
      <div className="absolute inset-0 rounded-md bg-black/0 transition-all duration-300 group-hover:bg-black/20"></div>
    </div>
  );
}
