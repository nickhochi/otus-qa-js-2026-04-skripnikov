const apiClient = require('../config/apiClient');

async function generateToken({ userName, password }) {
  return apiClient.post('/Account/v1/GenerateToken', { userName, password });
}

async function authorized({ userName, password }) {
  return apiClient.post('/Account/v1/Authorized', { userName, password });
}

async function login({ userName, password }) {
  return apiClient.post('/Account/v1/Login', { userName, password });
}

module.exports = {
  generateToken,
  authorized,
  login,
};
