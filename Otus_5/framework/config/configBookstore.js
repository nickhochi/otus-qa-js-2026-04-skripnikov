module.exports = {
  baseURL: process.env.TEST_BOOKSTORE_API_URL ?? 'https://bookstore.demoqa.com',

  auth: {
    userName: process.env.TEST_BOOKSTORE_USERNAME,
    password: process.env.TEST_BOOKSTORE_PASSWORD ?? 'Qwerty!12345',
    userId: process.env.TEST_BOOKSTORE_USER_ID,
    token: process.env.TEST_BOOKSTORE_TOKEN,
  },
};
