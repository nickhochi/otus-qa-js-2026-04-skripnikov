const { nameIsValid, fullTrim, getTotal } = require('../src/app.js');

describe('App', () => {
  test('принимает строковые символы', () => {
    // Arrange
    const name = 'nick'; // только строчные латинские символы

    // Act
    const result = nameIsValid(name);

    // Assert
    expect(result).toBe(true);
  });

  test.each([
    ['ni', true],
    ['n', false],
    ['nic', true],
    [' ', false],
  ])(
    'параметризованный тест с проверкой нижней границы имени пользователя. Имя "%s" должно возвращать %s',
    (n, expected) => {
      //Act
      const result = nameIsValid(n);

      //Assert
      expect(result).toBe(expected);
    },
  );

  test.each([
    [1, false, 'цифры'],
    ['$', false, 'специальный символ'],
    ['nick5353', false, 'смешанные символы'],
    ['.', false, 'точка'],
  ])(
    'параметризированный негативный тест на ввод нестроковых значений.Имя "%s" должно возвращать %s',
    (n, expected) => {
      //Act
      const result = nameIsValid(n);

      //Assert
      expect(result).toBe(expected);
    },
  );

  test('удаляет пробелы из строки', () => {
    // Arrange
    const text = 'Hi Nick';

    // Act
    const result = fullTrim(text);

    // Assert
    expect(result).toBe('HiNick');
  });

  test.each([
    ['  hi  nick  ', 'hinick'],
    ['no spaces', 'nospaces'],
    ['a b c d e', 'abcde'],
    ['', ''],
  ])(
    'параметризованный тест удаления пробелов. Строка "%s" должна стать "%s"',
    (input, expected) => {
      // Act
      const result = fullTrim(input);

      // Assert
      expect(result).toBe(expected);
    },
  );

  test('обрабатывает null и undefined', () => {
    // Arrange
    const text1 = null;
    const text2 = undefined;

    // Act
    const result1 = fullTrim(text1);
    const result2 = fullTrim(text2);

    // Assert
    expect(result1).toBe('');
    expect(result2).toBe('');
  });

  test('считает сумму заказа без скидки', () => {
    // Arrange
    const items = [
      { price: 10, quantity: 5 },
      { price: 20, quantity: 2 },
    ];

    // Act
    const result = getTotal(items);

    // Assert
    expect(result).toBe(90); // 10*5 + 20*2 = 50 + 40 = 90
  });

  test.each([
    [[{ price: 100, quantity: 1 }], 10, 90],
    [[{ price: 200, quantity: 1 }], 50, 100],
  ])(
    'параметризованный тест подсчёта суммы со скидкой. Сумма заказа %j со скидкой %d%% должна равняться %d',
    (items, discount, expected) => {
      // Act
      const result = getTotal(items, discount);

      // Assert
      expect(result).toBe(expected);
    },
  );

  test('выбрасывает ошибку при неверной скидке', () => {
    // Arrange
    const items = [{ price: 10, quantity: 1 }];

    // Assert
    expect(() => getTotal(items, '10')).toThrow('Скидка должна быть числом');
    expect(() => getTotal(items, -10)).toThrow('Процент скидки должен быть от 0 до 99');
    expect(() => getTotal(items, 100)).toThrow('Процент скидки должен быть от 0 до 99');
    expect(() => getTotal(items, 150)).toThrow('Процент скидки должен быть от 0 до 99');
  });
});
