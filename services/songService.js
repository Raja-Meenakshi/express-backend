const repo = require("../repositories/songRepository");
exports.createSong = (song) => repo.add(song);
exports.getSongs = () => repo.getAll();
exports.getSong = (id) => repo.getById(id);
exports.updateSong = (id, data) => repo.update(id, data);
exports.deleteSong = (id) => repo.remove(id);
