const apiClient = require('../config/apiClient');

async function createUser({ userName, password }) {
  return apiClient.post('/Account/v1/User', { userName, password });
}

async function getUser({ userId, token }) {
  return apiClient.get(`/Account/v1/User/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

async function deleteUser({ userId, token }) {
  return apiClient.delete(`/Account/v1/User/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}

module.exports = {
  createUser,
  getUser,
  deleteUser,
};
