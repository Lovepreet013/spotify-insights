import { ArrowRight } from 'lucide-react';
import { redirectToAuthCodeFlow } from '../utils/utils';

const client_id = import.meta.env.VITE_CLIENT_ID;

const Home = () => {

    const login = () => {
        redirectToAuthCodeFlow(client_id);
    }


    return (
        <div className="min-h-screen bg-black text-white relative overflow-hidden font-sans selection:bg-[#1DB954] selection:text-black">
        
        {/* Dynamic Background Elements */}
        <div className="absolute inset-0 bg-black z-0">
            <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#1DB954]/10 rounded-full blur-[120px] animate-pulse delay-700" />
            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size[60px_60px] mask[radial-gradient(ellipse_80%_80%_at_50%_50%,black_40%,transparent_100%)]" />
        </div>

        <div className="relative z-10 container mx-auto px-6 h-screen flex flex-col justify-center items-center">


            {/* Headlines */}
            <div className="text-center max-w-5xl space-y-6 mb-12">
                <h1 className={`text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white transition-all duration-1000 delay-300 transform`}>
                Your Music. <br />
                {/* Gradient Text */}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-[#1DB954] via-green-200 to-[#1DB954] animate-gradient">Decoded.</span>
                </h1>
                <p className={`text-lg md:text-2xl text-zinc-400 font-light max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-500 transform`}>
                Go beyond the playlist. Visualize your listening habits, explore your top genres, and discover your unique audio personality.
                </p>
            </div>

            {/* CTA Buttons */}
            <div className={`flex flex-col md:flex-row items-center gap-5 transition-all duration-1000 delay-700 transform`}>
                <button 
                    onClick={login}
                    className="group flex items-center gap-3 px-8 py-4 bg-[#1DB954] text-black rounded-full font-bold text-lg hover:bg-[#1ed760] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(29,185,84,0.4)] cursor-pointer"
                >
                <img src="/icon-black.png" alt="spotify icon" width={30} height={30}/>
                <span>Connect with Spotify</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

        </div>
        
        </div>
    );
};
export default Home;