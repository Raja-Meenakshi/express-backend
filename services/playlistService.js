const playlists = {};
exports.addToPlaylist = (userId, song) => {
  if (!playlists[userId]) playlists[userId] = [];
  playlists[userId].push(song);
};
exports.getPlaylist = (userId) => playlists[userId] || [];
