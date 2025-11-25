import { generateCodeChallenge, generateCodeVerifier } from "./helper";

const redirectURL = import.meta.env.VITE_REDIRECT_URI;

export async function redirectToAuthCodeFlow(clientId) {
    // TODO: Redirect to Spotify authorization page

    //a code verifier is a high-entropy cryptographic random string with a length between 43 and 128 characters
    const verifier = generateCodeVerifier(128);

    //Once the code verifier has been generated, we must transform (hash) it using the SHA256 algorithm. This is the value that will be sent within the user authorization request.
    const challenge = await generateCodeChallenge(verifier);

    localStorage.setItem("verifier", verifier);

    const params = new URLSearchParams();
    params.append("client_id", clientId);
    params.append("response_type", "code");
    params.append("redirect_uri", `${redirectURL}`);
    params.append("scope", "user-read-private user-read-email user-library-read user-read-recently-played user-top-read user-follow-read playlist-read-private user-read-currently-playing user-read-playback-state user-top-read ");
    params.append("code_challenge_method", "S256");
    params.append("code_challenge", challenge);

    document.location = `https://accounts.spotify.com/authorize?${params.toString()}`;
}

export async function getAccessToken(clientId, code) {
    const verifier = localStorage.getItem("verifier");
  
    const params = new URLSearchParams();
    params.append("client_id", clientId);
    params.append("grant_type", "authorization_code");
    params.append("code", code);
    params.append("redirect_uri", `${redirectURL}`); // Remove /callback
    params.append("code_verifier", verifier);
  
    console.log("Trying to get Access Token");
    console.log("Redirect URI:", redirectURL); // Debug log
  
    const result = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params
    });
  
    console.log("Response status:", result.status);
  
    const { access_token } = await result.json();
    console.log("Access token received");
  
    return access_token;
}

export async function fetchProfile(token) {
    // TODO: Call Web API
    const result = await fetch("https://api.spotify.com/v1/me", {
        method: "GET", headers: { Authorization: `Bearer ${token}` }
    });

    return await result.json();
}

export async function getSavedTracks(token){
    // console.log("Token being used:", token);
    
    const result = await fetch("https://api.spotify.com/v1/me/tracks?limit=50", {
        method: "GET", 
        headers: { Authorization: `Bearer ${token}` }
    });

    console.log("Response status:", result.status);

    const data = await result.json();
    console.log("Saved tracks:", data);
    
    return data;
}

export async function getRecentlyPlayed(token){
    // console.log("Token being used:", token);
    
    const result = await fetch("https://api.spotify.com/v1/me/player/recently-played", {
        method: "GET", 
        headers: { Authorization: `Bearer ${token}` }
    });

    console.log("Response status:", result.status);

    const data = await result.json();
    console.log("Recently Played:", data);
    
    return data;
}
// ---------------------
export async function getTopArtists(token, timeRange = "medium_term") {
    const result = await fetch(`https://api.spotify.com/v1/me/top/artists?time_range=${timeRange}`, {
        method: "GET", 
        headers: { Authorization: `Bearer ${token}` }
    });

    console.log("Top Artists Response status:", result.status);
    const data = await result.json();
    console.log("Top Artists:", data);
    
    return data;
}

export async function getTopTracks(token, timeRange = "medium_term") {
    const result = await fetch(`https://api.spotify.com/v1/me/top/tracks?time_range=${timeRange}`, {
        method: "GET", 
        headers: { Authorization: `Bearer ${token}` }
    });

    console.log("Top Tracks Response status:", result.status);
    const data = await result.json();
    console.log("Top Tracks:", data);
    
    return data;
}