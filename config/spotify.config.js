// config/spotify.config.js
import SpotifyWebApi from "spotify-web-api-node";
import dotenv from "dotenv";
dotenv.config();

const spotifyApi = new SpotifyWebApi({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  redirectUri: process.env.SPOTIFY_REDIRECT_URI, // ✅ use .env value here
});

// Set refresh token (used for getting new access tokens)
spotifyApi.setRefreshToken(process.env.SPOTIFY_REFRESH_TOKEN);

// 🔁 Refresh access token and store it internally
export const refreshAccessToken = async () => {
  try {
    const data = await spotifyApi.refreshAccessToken();
    spotifyApi.setAccessToken(data.body.access_token);
    console.log("✅ Spotify access token refreshed successfully");
  } catch (err) {
    console.error("❌ Error refreshing access token:", err.body || err.message);
  }
};

export default spotifyApi;
