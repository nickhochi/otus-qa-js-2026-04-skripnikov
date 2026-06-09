const config = require('../framework/config/configBookstore');
const { AuthService, UserService } = require('../framework');
const { uniqueUserName } = require('../framework/fixtures/user.fixture');

describe('Авторизация', () => {
  it('Успешная авторизация', async () => {
    // Arrange — создаём пользователя, пароль берём из конфига
    const userName = uniqueUserName('auth');
    const password = config.auth.password;

    await UserService.createUser({ userName, password });

    // Act
    const response = await AuthService.generateToken({ userName, password });

    // Assert
    expect(response.status).toEqual(200);
    expect(response.data.status).toMatch(/Success/i);
    expect(response.data.result).toBe('User authorized successfully.');
    expect(response.data.token).toBeTruthy();
  });
});

describe('Удаление пользователя', () => {
  it('Успешное удаление пользователя', async () => {
    // Arrange — создаём пользователя и получаем токен
    const userName = uniqueUserName('del');
    const password = config.auth.password;

    const createResponse = await UserService.createUser({ userName, password });
    const authResponse = await AuthService.generateToken({ userName, password });

    const userId = createResponse.data.userID;
    const token = authResponse.data.token;

    // Act
    const response = await UserService.deleteUser({ userId, token });

    // Assert
    expect(createResponse.status).toEqual(201);
    expect(authResponse.data.status).toMatch(/Success/i);
    expect(response.status).toEqual(204);
  });
});

describe('Получение информации о пользователе', () => {
  it('Успешное получение информации о пользователе', async () => {
    // Arrange — создаём пользователя и получаем токен
    const userName = uniqueUserName('get');
    const password = config.auth.password;

    const createResponse = await UserService.createUser({ userName, password });
    const authResponse = await AuthService.generateToken({ userName, password });

    const userId = createResponse.data.userID;
    const token = authResponse.data.token;

    // Act
    const response = await UserService.getUser({ userId, token });

    // Assert
    // GET /User/{id} возвращает userId (не userID, как при создании)
    expect(response.status).toEqual(200);
    expect(response.data.userId).toBe(userId);
    expect(response.data.username).toBe(userName);
    expect(response.data.books).toEqual([]);
  });
});
