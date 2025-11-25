const Skeleton = ({ className = "" }) => (
    <div className={`animate-pulse bg-[#2a2a2a] rounded-md ${className}`} />
);

const SkeletonDashboard = () => {
    return (
        <div className="w-full min-h-screen bg-[#121212] text-white">
            
            {/* Header Skeleton */}
            <header className="py-5 px-6 border-b border-neutral-800 flex items-center justify-between">
                <Skeleton className="h-8 w-40" />

                <div className="flex items-center gap-4">
                    {/* Time range buttons */}
                    <Skeleton className="h-8 w-24 rounded-full" />
                    <Skeleton className="h-8 w-24 rounded-full" />
                    <Skeleton className="h-8 w-24 rounded-full" />

                    {/* Profile */}
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-8 w-8 rounded-full" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* Liked Songs card */}
                    <div className="bg-[#181818] border border-neutral-800 p-6 rounded-xl">
                        <Skeleton className="h-4 w-24 mb-3" />
                        <Skeleton className="h-10 w-20 mb-2" />
                        <Skeleton className="h-3 w-32" />
                    </div>

                    {/* Recently Played */}
                    <div className="bg-[#181818] border border-neutral-800 p-6 rounded-xl flex justify-between">
                        <div className="flex-1 pr-4">
                            <Skeleton className="h-4 w-24 mb-3" />
                            <Skeleton className="h-6 w-48 mb-2" />
                            <Skeleton className="h-4 w-32" />
                        </div>
                        <Skeleton className="h-16 w-16 rounded-md" />
                    </div>
                </div>

                {/* Top Artist + Top Tracks */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Top Artist */}
                    <div>
                        <Skeleton className="h-6 w-40 mb-4" />
                        <div className="bg-[#181818] border border-neutral-800 p-6 rounded-xl flex gap-6">
                            <Skeleton className="h-40 w-40 rounded-full" />
                            <div className="flex flex-col flex-1">
                                <Skeleton className="h-10 w-48 mb-3" />
                                <div className="flex gap-2 mb-3">
                                    <Skeleton className="h-6 w-16 rounded-full" />
                                    <Skeleton className="h-6 w-20 rounded-full" />
                                    <Skeleton className="h-6 w-12 rounded-full" />
                                </div>
                                <Skeleton className="h-6 w-32 mt-auto" />
                            </div>
                        </div>
                    </div>

                    {/* Top Tracks */}
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <Skeleton className="h-6 w-32" />
                            <Skeleton className="h-4 w-10" />
                        </div>

                        <div className="bg-[#181818] border border-neutral-800 p-2 rounded-xl">
                            <div className="space-y-3">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="flex items-center p-3">
                                        <Skeleton className="w-6 h-4 mr-4" />
                                        <Skeleton className="w-12 h-12 rounded mr-4" />
                                        <div className="flex-1 space-y-2">
                                            <Skeleton className="h-4 w-40" />
                                            <Skeleton className="h-3 w-24" />
                                        </div>
                                        <Skeleton className="h-3 w-10" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Other artists */}
                <div>
                    <div className="flex items-center justify-between mb-5">
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-4 w-10" />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="bg-[#181818] p-4 rounded-xl border border-neutral-800">
                                <Skeleton className="aspect-square w-full rounded-full mb-4" />
                                <Skeleton className="h-4 w-24 mx-auto" />
                                <Skeleton className="h-3 w-16 mx-auto mt-2" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonDashboard;