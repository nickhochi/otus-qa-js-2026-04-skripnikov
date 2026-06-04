const baseUrl = 'https://bookstore.demoqa.com';
const validPassword = 'Qwerty!12345';

// Генерирует уникальный логин для API-тестов (чтобы не было конфликта "логин уже занят")
function uniqueUserName(prefix = 'user') {
  // prefix — метка теста (dup, ok, token...)
  // Date.now() — текущее время в миллисекундах
  // Math.random().toString(36).slice(2, 8) — случайные 6 символов (a-z, 0-9)
  // Пример результата: ok_1717338123456_k9f2ab
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

describe('Registration', () => {
  // Тест 1: Создание пользователя с ошибкой, логин уже используется
  it('Создание пользователя с ошибкой, логин уже используется', async () => {
    // Проверяем, что повторная регистрация с тем же userName возвращает ошибку 406

    // Arrange
    const userName = uniqueUserName('dup');

    await fetch(`${baseUrl}/Account/v1/User`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: userName,
        password: validPassword,
      }),
    });

    // Act
    const response = await fetch(`${baseUrl}/Account/v1/User`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: userName,
        password: validPassword,
      }),
    });

    const data = await response.json();

    // Assert
    expect(response.status).toEqual(406);
    expect(data.message).toMatch(/exists|used|User exists/i);
  });

  // Тест 2: Создание пользователя с ошибкой, пароль не подходит
  it('Создание пользователя с ошибкой, пароль не подходит', async () => {
    // Проверяем, что слабый пароль (не по правилам API) возвращает ошибку 400

    // Arrange
    const userName = uniqueUserName('badpass');
    const invalidPassword = '123';

    // Act
    const response = await fetch(`${baseUrl}/Account/v1/User`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: userName,
        password: invalidPassword,
      }),
    });

    const data = await response.json();

    // Assert
    expect(response.status).toEqual(400);
    expect(data.message).toMatch(/Passwords must have|password/i);
  });

  // Тест 3: Создание пользователя успешно
  it('Создание пользователя успешно', async () => {
    // Проверяем успешную регистрацию: статус 201 и наличие userID в ответе

    // Arrange
    const userName = uniqueUserName('ok');

    // Act
    const response = await fetch(`${baseUrl}/Account/v1/User`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: userName,
        password: validPassword,
      }),
    });

    const data = await response.json();

    // Assert
    expect(response.status).toEqual(201);
    expect(data.userID).toBeTruthy();
    expect(data.books).toEqual([]);
  });
});

describe('Authentication', () => {
  // Тест 4: Генерация токена с ошибкой
  it('Генерация токена с ошибкой', async () => {
    // Проверяем, что при неверных учётных данных токен не выдаётся (status: Failed)

    // Arrange
    const userName = 'no_such_user_99999';
    const password = 'WrongPass!1';

    // Act
    const response = await fetch(`${baseUrl}/Account/v1/GenerateToken`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: userName,
        password: password,
      }),
    });

    const data = await response.json();

    // Assert
    expect(response.status).toEqual(200);
    expect(data.status).toMatch(/Failed/i);
    expect(data.token).toBeFalsy();
    expect(data.result).toMatch(/not authorized|User authorization failed/i);
  });

  // Тест 5: Генерация токена успешно
  it('Генерация токена успешно', async () => {
    // Проверяем успешную авторизацию: status Success и непустой token

    // Arrange
    const userName = uniqueUserName('token');

    await fetch(`${baseUrl}/Account/v1/User`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: userName,
        password: validPassword,
      }),
    });

    // Act
    const response = await fetch(`${baseUrl}/Account/v1/GenerateToken`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: userName,
        password: validPassword,
      }),
    });

    const data = await response.json();

    // Assert
    expect(response.status).toEqual(200);
    expect(data.status).toMatch(/Success/i);
    expect(data.token).toBeTruthy();
  });
});
