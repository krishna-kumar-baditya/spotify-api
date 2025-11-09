import SpotifyWebApi from "spotify-web-api-node";
import dotenv from "dotenv";
dotenv.config();

const spotifyApi = new SpotifyWebApi({
  clientId: process.env.SPOTIFY_CLIENT_ID,
  clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
  redirectUri: "http://localhost:5000/callback",
});

const scopes = [
  "user-read-currently-playing",
  "user-read-playback-state",
  "user-modify-playback-state",
  "user-top-read",
  "user-follow-read",
];

// STEP 1: Run this script once to get the authorization URL
const authorizeURL = spotifyApi.createAuthorizeURL(scopes, "state-key");
console.log("Visit this URL in your browser:");
console.log(authorizeURL);
