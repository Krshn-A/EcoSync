import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

export const DashboardSkeleton = () => {
  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header Skeleton */}
      <header className="bg-gradient-eco text-white p-6 rounded-b-3xl shadow-xl">
        <div className="max-w-lg mx-auto">
          <Skeleton className="h-4 w-32 mb-2 bg-white/20" />
          <div className="flex items-baseline gap-2 mb-4">
            <Skeleton className="h-12 w-32 bg-white/20" />
            <Skeleton className="h-6 w-24 bg-white/20" />
          </div>
          
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="bg-white/10 backdrop-blur border-white/20 p-3 rounded-xl">
                <Skeleton className="h-5 w-5 mb-1 bg-white/20" />
                <Skeleton className="h-3 w-16 mb-1 bg-white/20" />
                <Skeleton className="h-4 w-12 bg-white/20" />
              </Card>
            ))}
          </div>
        </div>
      </header>

      {/* Content Skeleton */}
      <main className="max-w-lg mx-auto px-4 py-6 space-y-4">
        <Skeleton className="h-7 w-40 mb-4" />
        
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="p-6 rounded-2xl">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-12 w-12 rounded-xl" />
                  <div>
                    <Skeleton className="h-5 w-24 mb-2" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                </div>
                <Skeleton className="h-8 w-20 rounded-full" />
              </div>
              <Skeleton className="h-2 w-full mb-3 rounded-full" />
              <div className="flex justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-16" />
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export const ProfileSkeleton = () => {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-gradient-eco text-white p-6 rounded-b-3xl shadow-xl">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Skeleton className="h-20 w-20 rounded-full bg-white/20" />
            <div className="flex-1">
              <Skeleton className="h-6 w-32 mb-2 bg-white/20" />
              <Skeleton className="h-4 w-40 mb-1 bg-white/20" />
              <Skeleton className="h-4 w-28 bg-white/20" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="p-5 rounded-2xl">
            <Skeleton className="h-6 w-40 mb-4" />
            <div className="space-y-3">
              {[1, 2, 3].map((j) => (
                <div key={j} className="flex justify-between p-3 bg-muted/20 rounded-xl">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-32" />
                </div>
              ))}
            </div>
          </Card>
        ))}
      </main>
    </div>
  );
};
