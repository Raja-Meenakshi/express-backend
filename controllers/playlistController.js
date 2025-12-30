const service = require("../services/playlistService");

exports.add = (req, res) => {
  service.addToPlaylist(req.user.id, req.body);
  res.json({ message: "Added to playlist" });
};

exports.get = (req, res) =>
  res.json(service.getPlaylist(req.user.id));
