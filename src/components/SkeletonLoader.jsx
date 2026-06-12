export default function SkeletonLoader() {
  return (
    <div className="w-full max-w-5xl mx-auto border border-emerald-100/30 rounded-3xl p-6 md:p-8 bg-white shadow-sm overflow-hidden mb-12">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
        {/* Image Skeleton */}
        <div className="w-full lg:w-1/2 aspect-video rounded-2xl bg-gradient-to-r from-slate-100 via-[#E8FFF5]/40 to-slate-100 bg-[length:200%_100%] animate-pulse overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
        </div>

        {/* Content Skeleton */}
        <div className="w-full lg:w-1/2 flex flex-col space-y-5">
          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-6 w-16 md:w-20 rounded-full bg-slate-100 animate-pulse"
              />
            ))}
          </div>

          {/* Title Skeleton */}
          <div className="h-8 md:h-10 w-2/3 rounded-lg bg-slate-100 animate-pulse" />

          {/* Description Skeleton */}
          <div className="space-y-2">
            <div className="h-4 w-full rounded bg-slate-100 animate-pulse" />
            <div className="h-4 w-full rounded bg-slate-100 animate-pulse" />
            <div className="h-4 w-5/6 rounded bg-slate-100 animate-pulse" />
          </div>

          {/* Buttons Skeleton */}
          <div className="flex gap-4 pt-2">
            <div className="h-10 w-32 rounded-xl bg-slate-100 animate-pulse" />
            <div className="h-10 w-32 rounded-xl bg-slate-100 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
