const service = require("../services/songService");
exports.create = (req, res) => {
  service.createSong({ id: Date.now(), ...req.body });
  res.json({ message: "Song added" });
};
exports.getAll = (req, res) => res.json(service.getSongs());
exports.getById = (req, res) =>
  res.json(service.getSong(Number(req.params.id)));
exports.update = (req, res) => {
  service.updateSong(Number(req.params.id), req.body);
  res.json({ message: "Song updated" });
};
exports.remove = (req, res) => {
  service.deleteSong(Number(req.params.id));
  res.json({ message: "Song deleted" });
};
