const { songs } = require("../models/songModel");

exports.getAll = () => songs;

exports.getById = (id) => songs.find(s => s.id === id);

exports.add = (song) => songs.push(song);

exports.update = (id, data) => {
  const index = songs.findIndex(s => s.id === id);
  if (index !== -1) songs[index] = { ...songs[index], ...data };
};

exports.remove = (id) => {
  const index = songs.findIndex(s => s.id === id);
  if (index !== -1) songs.splice(index, 1);
};
