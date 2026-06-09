const axios = require('axios');
const config = require('./configBookstore');

const apiClient = axios.create({
  baseURL: config.baseURL,
  headers: { 'Content-Type': 'application/json' },
  validateStatus: () => true,
});

module.exports = apiClient;
