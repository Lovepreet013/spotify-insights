import { TrendingUp, Users } from "lucide-react";
import TimeRangeFilter from "./TimeRangeFilter";

const TopArtistsView = ({ profile, timeRange, onTimeRangeChange, dashboardData }) => {
    const getTopArtists = dashboardData?.topArtists;

    return (
        <div className="w-full min-h-screen relative bg-[#121212] text-white font-sans">
            {/* Header */}
            <header className="py-5 px-6 bg-[#121212]/95 backdrop-blur-sm flex items-center justify-between border-b border-b-neutral-800 sticky top-0 z-50">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Top Artists</h1>
                    <p className="text-sm text-gray-400 mt-1">Your most listened to artists</p>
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

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Stats Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <div className="bg-[#181818] border border-neutral-800 p-4 rounded-xl">
                        <p className="text-gray-400 text-sm font-medium mb-1">Total Artists</p>
                        <p className="text-3xl font-bold text-green-500">{getTopArtists?.items?.length || 0}</p>
                    </div>
                    <div className="bg-[#181818] border border-neutral-800 p-4 rounded-xl">
                        <p className="text-gray-400 text-sm font-medium mb-1">Unique Genres</p>
                        <p className="text-3xl font-bold text-purple-500">
                            {new Set(getTopArtists?.items?.flatMap(artist => artist.genres)).size || 0}
                        </p>
                    </div>
                    <div className="bg-[#181818] border border-neutral-800 p-4 rounded-xl">
                        <p className="text-gray-400 text-sm font-medium mb-1">Avg Popularity</p>
                        <p className="text-3xl font-bold text-blue-500">
                            {Math.round((getTopArtists?.items?.reduce((acc, artist) => acc + artist.popularity, 0) || 0) / (getTopArtists?.items?.length || 1))}
                        </p>
                    </div>
                </div>

                {/* Top 3 Artists Highlight */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {getTopArtists?.items?.slice(0, 3).map((artist, index) => (
                        <div 
                            key={artist.id} 
                            className="bg-linear-to-br from-[#181818] to-[#252525] border border-neutral-800 p-6 rounded-xl hover:border-neutral-600 transition-all relative overflow-hidden group"
                        >
                            <div className="absolute top-4 right-4 bg-green-500 text-black font-bold text-xs px-3 py-1 rounded-full">
                                #{index + 1}
                            </div>
                            
                            <div className="aspect-square w-full rounded-full overflow-hidden mb-4 shadow-2xl border-4 border-[#121212] group-hover:scale-105 transition-transform">
                                <img
                                    src={artist.images[0]?.url}
                                    alt={artist.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            
                            <h2 className="text-xl font-bold mb-2 text-center truncate">{artist.name}</h2>
                            
                            <div className="flex flex-wrap justify-center gap-2 mb-3">
                                {artist.genres?.slice(0, 2).map((genre) => (
                                    <span 
                                        key={genre}
                                        className="bg-[#333] px-2 py-1 rounded-full text-[10px] font-bold uppercase text-gray-300"
                                    >
                                        {genre}
                                    </span>
                                ))}
                            </div>
                            
                            <div className="flex items-center justify-center text-xs text-gray-400 space-x-2 bg-[#1a1a1a] px-3 py-1.5 rounded-lg">
                                <TrendingUp size={12} className="text-green-500" />
                                <span>Popularity: <span className="text-white font-bold">{artist.popularity}</span></span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* All Artists Grid */}
                <div>
                    <h2 className="text-xl font-bold mb-4">All Your Top Artists</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {getTopArtists?.items?.slice(3).map((artist, index) => (
                            <div 
                                key={artist.id}
                                className="bg-[#181818] p-4 rounded-xl border border-neutral-800 hover:bg-[#282828] hover:-translate-y-1 transition-all cursor-pointer group"
                            >
                                <div className="relative">
                                    <div className="aspect-square w-full rounded-full overflow-hidden mb-3 shadow-lg">
                                        <img
                                            src={artist?.images[0]?.url}
                                            alt={artist.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="absolute top-2 right-2 bg-[#121212]/80 backdrop-blur-sm text-white font-bold text-xs px-2 py-1 rounded-full">
                                        #{index + 4}
                                    </div>
                                </div>
                                
                                <h3 className="font-bold text-sm text-center truncate mb-1">{artist.name}</h3>
                                
                                {artist.genres?.[0] && (
                                    <p className="text-xs text-gray-500 text-center truncate">{artist.genres[0]}</p>
                                )}
                                
                                <div className="flex items-center justify-center mt-2 text-xs text-gray-400">
                                    <Users size={10} className="mr-1" />
                                    <span className="font-medium">{artist.followers?.total?.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopArtistsView;