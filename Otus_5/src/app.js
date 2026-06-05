/**
 * Проверка имени пользователя
 * @param {string} name
 * @returns {boolean}
 */
const nameIsValid = (name) => typeof name === 'string' && name.length >= 2 && /^[a-z]+$/.test(name);
module.exports = { nameIsValid };

/**
 * Удаление пробелов из строки
 *
 * @param {string} text
 * @returns {string}
 */
const fullTrim = (text) => (text ?? '').replace(/\s+/g, '');

/**
 * Подсчёт суммы заказа
 *
 * @param {[{quantity: number, name?: string, price: number}]} items
 * @param {number} discount
 * @returns {number}
 * @throws Вернёт ошибку, если скидка не число и больше 99 или меньше 0
 * @example getTotal([{ price: 10, quantity: 10 }]) // 100
 * @example getTotal([{ price: 10, quantity: 1 }]) // 10
 * @example getTotal([{ price: 10, quantity: 1 }, { price: 10, quantity: 9 }]) // 100
 * @example getTotal([{ price: 10, quantity: 0 }], { price: 10, quantity: 9 }) // 90
 * @example getTotal([{ price: 10, quantity: 10 }], 10) // 90
 * @example getTotal([{ price: 10, quantity: 10 }], 100) // 0
 */
const getTotal = (items = [], discount = 0) => {
  if (typeof discount !== 'number') {
    throw new Error('Скидка должна быть числом');
  }
  if (discount < 0 || discount >= 100) {
    throw new Error('Процент скидки должен быть от 0 до 99');
  }

  const total = items.reduce((acc, { price, quantity }) => acc + price * quantity, 0);
  return total * (1 - discount / 100);
};

module.exports = { nameIsValid, fullTrim, getTotal };

const scores = {
  Nick: 7,
  Nam: 5,
  Nim: 2,
};

/**
 * Вычисляет сумму всех баллов успеваемости из объекта с оценками.
 *
 * Функция принимает объект, где ключи — это имена (никнеймы) студентов,
 * а значения — их баллы (числовые значения успеваемости). Функция перебирает
 * все свойства объекта и возвращает общую сумму баллов.
 *
 * @param {Object.<string, number>} scores - Объект с баллами студентов.
 * @returns {number} Сумма всех баллов.

**/

function getScore(scores) {
  let total = 0;
  for (let key in scores) {
    total += scores[key];
  }
  return total;
}

console.log(getScore(scores));
