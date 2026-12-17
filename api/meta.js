'use strict';
const { getMeta } = require('./_db');
module.exports = (req, res) => {
  try {
    const data = getMeta();
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(data);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
};
