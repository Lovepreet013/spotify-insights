import { useEffect, useRef, useState } from "react";
import { fetchProfile, getAccessToken, getSavedTracks, getTopArtists, getTopTracks, getRecentlyPlayed } from "../utils/utils";
import Sidebar from "../components/Sidebar";
import DashboardContent from "../components/DashboardContent";
import SkeletonDashboard from "../components/SkeletonDashboard";
import { useNavigate } from "react-router";

const clientId = import.meta.env.VITE_CLIENT_ID;

const Dashboard = () => {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const [profile, setProfile] = useState(null);
    const [token, setToken] = useState(localStorage.getItem("access_token"));

    const navigate = useNavigate();
    
    // Add state for dashboard data
    const [dashboardData, setDashboardData] = useState({
        topArtists: null,
        topTracks: null,
        savedTracks: null,
        recentlyPlayed: null
    });
    
    const [timeRange, setTimeRange] = useState("medium_term");
    const [currentTab, setCurrentTab] = useState(0);
  
    const hasRun = useRef(false);
  
    // Handle OAuth callback on page load
    useEffect(() => {

      if (hasRun.current) return;
  
      const handleCallback = async () => {
        const params = new URLSearchParams(window.location.search);
        const code = params.get("code");
  
        if (code) {
          hasRun.current = true;
          setLoading(true);
          setError(null);

          try {
            const accessToken = await getAccessToken(clientId, code);
            const profileData = await fetchProfile(accessToken);
  
            localStorage.setItem("access_token", accessToken);
            setToken(accessToken);
            setProfile(profileData);
            console.log(profileData);
            
            window.history.replaceState({}, document.title, "/dashboard");

          } catch (err) {
            console.error("Error during authentication:", err);
            setError(err.message);
            hasRun.current = false;
          } finally {
            setLoading(false);
          }
        }

        // Load profile if token exists
        if(token && !profile){
            const profileData = await fetchProfile(token);
            setProfile(profileData);
        }
      };
  
      handleCallback();
    }, [token]);

    // Fetch dashboard data when token or timeRange changes
    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!token) return;

            setLoading(true);
            try {
                const [topArtistsData, topTracksData, savedTracksData, recentlyPlayedData] = await Promise.all([
                    getTopArtists(token, timeRange),
                    getTopTracks(token, timeRange),
                    getSavedTracks(token),
                    getRecentlyPlayed(token)
                ]);

                setDashboardData({
                    topArtists: topArtistsData,
                    topTracks: topTracksData,
                    savedTracks: savedTracksData,
                    recentlyPlayed: recentlyPlayedData
                });
            } catch (err) {
                console.error("Error fetching dashboard data:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [token, timeRange]);

    const handleTimeRangeChange = (newRange) => {
        setTimeRange(newRange);
    };
  
    const logOut = () => {
      setProfile(null);
      setError(null);
      setDashboardData({
          topArtists: null,
          topTracks: null,
          savedTracks: null,
          recentlyPlayed: null
      });
      localStorage.removeItem("verifier");
      localStorage.removeItem("access_token");
      setToken(null);

      navigate("/");
    };

    return(
        <div className="bg-[#121212] flex w-full min-h-screen">
            <section>
                <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} logOut={logOut}/>
            </section>

            <section className="flex-1">
                {loading && !dashboardData.topArtists ? (
                  <SkeletonDashboard />
                ) : (
                    <DashboardContent 
                        profile={profile} 
                        currentTab={currentTab}
                        dashboardData={dashboardData}
                        timeRange={timeRange}
                        onTimeRangeChange={handleTimeRangeChange}
                    />
                )}
            </section>
        </div>
    )
};

export default Dashboard;