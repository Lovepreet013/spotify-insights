import { TrendingUp, Heart } from "lucide-react";
import { formatDuration } from "../utils/helper";
import TopTracksView from "./TopTracksView";
import TopArtistsView from "./TopArtistsView";
import TimeRangeFilter from "./TimeRangeFilter";

// Overview Component (original dashboard content)
const OverviewTab = ({ profile, dashboardData, timeRange, onTimeRangeChange }) => {
    const topArtist = dashboardData?.topArtists?.items?.[0];
    const recentItem = dashboardData?.recentlyPlayed?.items?.[0]; // Get the full recent item
    const recentTrack = recentItem?.track;

    // Helper to format played_at time (for demonstration)
    const formatPlayedAt = (timestamp) => {
        if (!timestamp) return 'Time Unknown';
        const date = new Date(timestamp);
        // Simple string formatting, adjust as needed (e.g., using a library like date-fns)
        return `Played at: ${date.toLocaleTimeString()} on ${date.toLocaleDateString()}`;
    };

    return (
        <div className="w-full min-h-screen relative bg-[#121212] text-white font-sans">
            {/* Header */}
            <header className="py-5 px-6 bg-[#121212]/95 backdrop-blur-sm flex items-center justify-between border-b border-b-neutral-800 sticky top-0 z-50">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
                </div>

                <div className="flex items-center gap-4">
                    <TimeRangeFilter selectedRange={timeRange} onRangeChange={onTimeRangeChange} />
                    
                    <section className="flex items-center space-x-3 bg-[#1a1a1a] border border-neutral-800 px-3 py-1.5 rounded-full hover:bg-[#252525] transition-colors cursor-pointer">
                        <div className="w-8 h-8 rounded-full overflow-hidden border border-neutral-700">
                            {profile && (
                                <img
                                    src={profile.images?.[1]?.url}
                                    alt="profile picture"
                                    className="object-cover w-full h-full"
                                />
                            )}
                        </div>
                        <h3 className="text-sm font-semibold pr-2">{profile?.display_name}</h3>
                    </section>
                </div>
            </header>

            <div className="max-w-7xl mx-auto">
                <section className="px-6 py-8 space-y-8">
                    {/* Quick Stats Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Liked Songs Card */}
                        <div className="bg-linear-to-br from-[#181818] to-[#202020] border border-neutral-800 p-6 rounded-xl flex items-center justify-between group hover:border-neutral-600 transition-all">
                            <div>
                                <h1 className="text-gray-400 font-medium mb-1">Liked Songs</h1>
                                <p className="text-4xl font-extrabold text-green-500">{dashboardData?.savedTracks?.total || 0}</p>
                                <p className="text-xs text-gray-500 mt-2 font-medium">Saved to your library</p>
                            </div>
                            <div className="h-12 w-12 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                                <Heart size={24} fill="currentColor" />
                            </div>
                        </div>

                        {/* Recently Played Card */}
                        <div className="bg-linear-to-br from-[#181818] to-[#202020] border border-neutral-800 p-6 rounded-xl flex items-center justify-between group hover:border-neutral-600 transition-all">
                            <div className="flex-1 min-w-0 pr-4">
                                <h1 className="text-gray-400 font-medium mb-2">Recently Played</h1>
                                {recentTrack ? (
                                    <>
                                        <p className="text-xl font-bold truncate">{recentTrack.name}</p>
                                        <p className="text-sm text-gray-400 truncate">By {recentTrack.artists[0].name}</p>
                                        
                                        {/* >>> MODIFIED DIV ADDED HERE with played_at time <<< */}
                                        <div className="text-xs text-green-500 font-semibold mt-1">
                                            {formatPlayedAt(recentItem?.played_at)}
                                        </div>
                                        {/* >>> END MODIFIED DIV <<< */}
                                    </>
                                ) : (
                                    <p className="text-gray-500">No recent history</p>
                                )}
                            </div>
                            {recentTrack && (
                                <div className="h-16 w-16 rounded-md overflow-hidden shadow-lg shrink-0">
                                    <img src={recentTrack.album.images[0].url} alt="Recent" className="w-full h-full object-cover" />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Main Content Grid */}
                    <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Top Artist Section */}
                        <div className="flex flex-col h-full">
                            <h1 className="text-xl font-bold mb-4">Your Top Artist</h1>
                            <div className="bg-[#181818] hover:bg-[#202020] transition-colors border border-neutral-800 p-6 rounded-xl grow flex flex-col justify-center">
                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
                                    <div className="w-40 h-40 shrink-0 rounded-full overflow-hidden shadow-2xl border-2 border-[#121212]">
                                        <img
                                            src={topArtist?.images?.[0]?.url}
                                            alt="top artist"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <div className="flex flex-col items-center sm:items-start text-center sm:text-left w-full pt-2">
                                        <p className="font-black text-3xl md:text-5xl mb-3 tracking-tight">{topArtist?.name}</p>

                                        <ul className="flex flex-wrap justify-center sm:justify-start gap-2 mb-4">
                                            {topArtist?.genres?.slice(0, 3).map((genre) => (
                                                <li
                                                    key={genre}
                                                    className="bg-[#333] px-3 py-1 border border-neutral-700 rounded-full text-[11px] font-bold uppercase tracking-wider text-gray-300"
                                                >
                                                    {genre}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="flex items-center text-xs text-gray-400 space-x-2 mt-auto bg-[#252525] px-3 py-1.5 rounded-lg">
                                            <TrendingUp size={14} className="text-green-500" />
                                            <p>Popularity: <span className="text-white font-bold">{topArtist?.popularity}</span>/100</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Top Tracks Section */}
                        <div className="flex flex-col h-full">
                            <div className="flex items-center justify-between mb-4">
                                <h1 className="capitalize text-xl font-bold">Top Tracks</h1>
                                
                            </div>
                            
                            <div className="bg-[#181818] border border-neutral-800 p-2 rounded-xl grow w-full">
                                <div className="flex flex-col">
                                    {dashboardData?.topTracks?.items?.slice(0, 4).map((track, index) => (
                                        <div key={track.id || track.name} className="flex items-center p-3 hover:bg-[#282828] rounded-lg transition-colors group cursor-default">
                                            <p className="w-6 text-gray-500 font-bold text-sm text-center">{index + 1}</p>

                                            <div className="w-12 h-12 rounded overflow-hidden mx-4 shrink-0 relative">
                                                <img
                                                    src={track.album.images[0].url}
                                                    alt={track.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>

                                            <div className="min-w-0 flex-1 pr-4">
                                                <p className="text-sm font-bold text-white truncate">{track.name}</p>
                                                <p className="text-xs text-gray-400 truncate">{track.album.artists[0].name}</p>
                                            </div>

                                            <div className="text-xs text-gray-500 font-medium tabular-nums">
                                                {formatDuration(track.duration_ms)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Other Artists Grid Section */}
                    <section className="">
                        <div className="flex items-center justify-between mb-5">
                            <h1 className="text-xl font-bold">Other artists you love</h1>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {dashboardData?.topArtists?.items?.slice(1, 6).map((artist) => (
                                <div key={artist.name} className="bg-[#181818] p-4 rounded-xl border border-neutral-800 hover:bg-[#282828] hover:-translate-y-1 transition-all cursor-pointer group">
                                    <div className="aspect-square w-full rounded-full overflow-hidden mb-4 shadow-lg group-hover:shadow-green-900/20">
                                        <img
                                            src={artist?.images[0].url}
                                            alt={artist.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <h1 className="font-bold text-sm text-center truncate px-2">{artist.name}</h1>
                                    <p className="text-xs text-gray-500 text-center mt-1">Artist</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </section>
            </div>
        </div>
    );
};

const DashboardContent = ({ profile, currentTab, dashboardData, timeRange, onTimeRangeChange }) => {
    // Render different components based on currentTab
    switch (currentTab) {
        case 0:
            return (
                <OverviewTab 
                    profile={profile}
                    dashboardData={dashboardData}
                    timeRange={timeRange}
                    onTimeRangeChange={onTimeRangeChange}
                />
            );
        case 1:
            return (
                <TopTracksView 
                    profile={profile} 
                    dashboardData={dashboardData}
                    timeRange={timeRange}
                    onTimeRangeChange={onTimeRangeChange}
                />
            );
        case 2:
            return (
                <TopArtistsView 
                    profile={profile}
                    dashboardData={dashboardData}
                    timeRange={timeRange}
                    onTimeRangeChange={onTimeRangeChange}
                />
            );
        default:
            return (
                <OverviewTab 
                    profile={profile}
                    dashboardData={dashboardData}
                    timeRange={timeRange}
                    onTimeRangeChange={onTimeRangeChange}
                />
            );
    }
}

export default DashboardContent;