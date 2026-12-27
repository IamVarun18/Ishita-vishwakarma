import { APPLE_ARTIST, SPOTIFY_ARTIST } from './site'

const ISHITA = 'Ishita Vishwakarma'
const spotifyTrack = id => `https://open.spotify.com/track/${id}`

// Newest first. Songs without their own Spotify / Apple Music link fall back to the artist page.
export const songs = [
  { title: 'Laagi Haldi', artist: ISHITA, duration: '3:55', date: '9 Dec 2026', category: 'Originals', youtubeId: 'XOwOG6V8O3U' },
  { title: 'Mere Solah Sawan', artist: `${ISHITA}, Manoj Muntashir`, duration: '3:29', date: '29 Apr 2026', category: 'Devotional', youtubeId: 'qfn7fUqykGs' },
  { title: 'Dil Mein Mere', artist: `Anu Malik x ${ISHITA}`, duration: '4:19', date: '24 Jan 2025', category: 'Originals', youtubeId: '9uenIIz4De8' },
  { title: 'Ishq Ho Gaya Hain Tumse', artist: `Anu Malik x ${ISHITA}`, duration: '3:28', date: '13 Dec 2024', category: 'Originals', youtubeId: 'J2Po4A4tO1U' },
  { title: 'Agle Janam Bhi Mujhko', artist: `Anu Malik x ${ISHITA}`, duration: '4:50', date: '27 Nov 2024', category: 'Originals', youtubeId: 'fB0IIlVc6Ms', spotifyId: '1Eu2U1MKeKtoh8PHt5JXGS' },
  { title: 'Ganesh Mantra - Om Gan Ganpataye Namo Namah', artist: ISHITA, duration: '6:41', date: '28 Jun 2024', category: 'Devotional', youtubeId: 'X06Z8IW_jCg' },
  { title: 'Baarish Mein', artist: ISHITA, duration: '5:09', date: '20 Jun 2024', category: 'Originals', youtubeId: '_2_Th93m3sQ' },
  { title: 'Ashutosh Shashank Shekhar', artist: `${ISHITA}, Samarpit Golani`, duration: '4:52', date: '1 Mar 2024', category: 'Devotional', spotifyId: '3WplOVPkcJCnmP4seGV7hh' },
  { title: 'Ram Ke Aane Se | Ayodhya Ram Mandir Anthem', artist: `Samarpit Golani, ${ISHITA}`, duration: '3:16', date: '18 Jan 2024', category: 'Devotional', youtubeId: 'AdX19OvxAC0' },
  { title: 'Prabhu Govardhan Girdhari', artist: `${ISHITA}, Aviral Kumar, Arjit Shrivastava`, duration: '3:54', date: '8 Nov 2023', category: 'Devotional', youtubeId: 'tumbfI7scCU', spotifyId: '4ftko0dTn32lYxtVcQUhV4', apple: 'https://music.apple.com/in/album/prabhu-govardhan-girdhari-single/1715642027' },
  { title: 'Meera Si Deewani Hogai', artist: ISHITA, duration: '4:01', date: '19 Oct 2023', category: 'Devotional', youtubeId: 'hdxk1D1o6L8', spotifyId: '3AuKqcydR3aE7jxqlzQNiC' },
  { title: 'Mann Jogiya', artist: `Arijit Singh, ${ISHITA}`, duration: '4:21', date: '25 Sep 2023', category: 'Playback Debut', youtubeId: '2oK_SyDC6pU', spotifyId: '1oHCAYOHUIrjBcizvDShgD', apple: 'https://music.apple.com/in/album/1707842803' },
  { title: 'Radhe Krishna Radhe Krishna', artist: ISHITA, duration: '44:38', date: '2 Sep 2023', category: 'Devotional', youtubeId: 'exV-aE9OrvU', spotifyId: '2FoUVJbYEEh4gSjmN2ibHP', apple: 'https://music.apple.com/in/album/radhe-krishna-radhe-krishna/1706826094?i=1706826095' },
  { title: 'Ab Navyug Ki Gangotri Se (Pragya Geet)', artist: ISHITA, duration: '6:59', date: '29 Jul 2023', category: 'Devotional', youtubeId: 'xo88d4ZhnSg' },
  { title: 'Hanuman Chalisa', artist: ISHITA, duration: '10:24', date: '16 Apr 2022', category: 'Devotional', youtubeId: 'Qya5cZBZNRI' },
  { title: 'Aarti Shri Durga Ji', artist: ISHITA, duration: '11:12', date: '14 Oct 2020', category: 'Devotional', youtubeId: 'Nix6Ts746iw' },
].map(song => ({
  ...song,
  spotify: song.spotifyId ? spotifyTrack(song.spotifyId) : SPOTIFY_ARTIST,
  apple: song.apple || APPLE_ARTIST,
  youtube: song.youtubeId ? `https://www.youtube.com/watch?v=${song.youtubeId}` : null,
}))

const byYoutubeId = id => songs.find(song => song.youtubeId === id)

export const popularSongs = ['XOwOG6V8O3U', 'qfn7fUqykGs'].map(byYoutubeId)
export const trendingSongs = ['X06Z8IW_jCg', 'tumbfI7scCU', 'Qya5cZBZNRI', 'xo88d4ZhnSg', 'AdX19OvxAC0', 'hdxk1D1o6L8', 'Nix6Ts746iw', 'exV-aE9OrvU'].map(byYoutubeId)
export const featuredVideos = ['2oK_SyDC6pU', '_2_Th93m3sQ', 'hdxk1D1o6L8'].map(byYoutubeId)
export const previewSongs = ['2oK_SyDC6pU', 'fB0IIlVc6Ms', 'tumbfI7scCU', 'exV-aE9OrvU'].map(byYoutubeId)
export const categories = ['All Music', ...new Set(songs.map(song => song.category))]
