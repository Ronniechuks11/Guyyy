'use strict';
const { getSites } = require('./_db');
module.exports = (req, res) => {
  try {
    const params = req.query || {};
    const data = getSites(params);
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(data);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
};
