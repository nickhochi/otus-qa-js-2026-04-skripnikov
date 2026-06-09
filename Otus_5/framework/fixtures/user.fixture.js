// Генерирует уникальный логин для API-тестов
function uniqueUserName(prefix = 'user') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

module.exports = {
  uniqueUserName,
};
