import { formatDuration } from "../utils/helper";
import { PlayCircle } from "lucide-react";
import TimeRangeFilter from "./TimeRangeFilter";

const TopTracksView = ({ profile, timeRange, onTimeRangeChange, dashboardData }) => {
    const getTopTracks = dashboardData?.topTracks;

    return (
        <div className="w-full min-h-screen relative bg-[#121212] text-white font-sans">
            {/* Header */}
            <header className="py-5 px-6 bg-[#121212]/95 backdrop-blur-sm flex items-center justify-between border-b border-b-neutral-800 sticky top-0 z-50">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Top Tracks</h1>
                    <p className="text-sm text-gray-400 mt-1">Your most played tracks</p>
                </div>

                <div className="flex items-center gap-4">
                    <TimeRangeFilter selectedRange={timeRange} onRangeChange={onTimeRangeChange} />
                    
                    <section className="flex items-center space-x-3 bg-[#1a1a1a] border border-neutral-800 px-3 py-1.5 rounded-full hover:bg-[#252525] transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-neutral-700">
                            {profile && (
                                <img
                                    src={profile?.images?.[1]?.url}
                                    alt="profile picture"
                                    className="object-cover w-full h-full"
                                />
                            )}
                        </div>
                        <h3 className="text-sm font-semibold pr-2">{profile?.display_name}</h3>
                    </section>
                </div>
            </header>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-[#181818] border border-neutral-800 p-4 rounded-xl">
                        <p className="text-gray-400 text-sm font-medium mb-1">Total Tracks</p>
                        <p className="text-3xl font-bold text-green-500">{getTopTracks?.items?.length || 0}</p>
                    </div>
                    <div className="bg-[#181818] border border-neutral-800 p-4 rounded-xl">
                        <p className="text-gray-400 text-sm font-medium mb-1">Unique Artists</p>
                        <p className="text-3xl font-bold text-blue-500">
                            {new Set(getTopTracks?.items?.map(track => track.artists[0].id)).size || 0}
                        </p>
                    </div>
                    <div className="bg-[#181818] border border-neutral-800 p-4 rounded-xl">
                        <p className="text-gray-400 text-sm font-medium mb-1">Total Duration</p>
                        <p className="text-3xl font-bold text-purple-500">
                            {Math.round((getTopTracks?.items?.reduce((acc, track) => acc + track.duration_ms, 0) || 0) / 60000)} min
                        </p>
                    </div>
                </div>

                {/* Tracks List */}
                <div className="bg-[#181818] border border-neutral-800 rounded-xl overflow-hidden">
                    <div className="grid grid-cols-[40px_60px_1fr_1fr_80px] gap-4 px-4 py-3 border-b border-neutral-800 text-xs font-bold text-gray-400 uppercase tracking-wider">
                        <div className="text-center">#</div>
                        <div></div>
                        <div>Title</div>
                        <div>Album</div>
                        <div className="text-right">Duration</div>
                    </div>

                    <div className="divide-y divide-neutral-800/50">
                        {getTopTracks?.items?.map((track, index) => (
                            <div 
                                key={track.id} 
                                className="grid grid-cols-[40px_60px_1fr_1fr_80px] gap-4 px-4 py-3 hover:bg-[#282828] transition-colors group cursor-pointer items-center"
                            >
                                <div className="text-center">
                                    <span className="text-gray-400 font-bold group-hover:hidden">{index + 1}</span>
                                    <PlayCircle size={18} className="hidden group-hover:inline text-white mx-auto" />
                                </div>

                                <div className="w-12 h-12 rounded overflow-hidden">
                                    <img
                                        src={track?.album?.images[0]?.url}
                                        alt={track.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-sm font-bold text-white truncate">{track.name}</p>
                                    <p className="text-xs text-gray-400 truncate">
                                        {track.artists.map(artist => artist.name).join(", ")}
                                    </p>
                                </div>

                                <div className="min-w-0">
                                    <p className="text-sm text-gray-400 truncate">{track.album.name}</p>
                                </div>

                                <div className="text-sm text-gray-400 font-medium tabular-nums text-right">
                                    {formatDuration(track.duration_ms)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopTracksView;