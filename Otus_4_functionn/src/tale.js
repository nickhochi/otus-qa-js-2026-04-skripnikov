function kolobok(character) {
  if (character === 'дедушка') {
    return 'Я от дедушки ушёл';
  } else if (character === 'заяц') {
    return 'Я от зайца ушёл';
  } else if (character === 'лиса') {
    return 'Меня съели';
  }
}

kolobok('дедушка');
kolobok('заяц');
kolobok('лиса');

console.log(kolobok('дедушка'));
console.log(kolobok('заяц'));
console.log(kolobok('лиса'));

function newYear(character) {
  if (character === 'Дед Мороз') {
    return `Дед Мороз! Дед Мороз! Дед Мороз!`;
  } else if (character === 'Снегурочка') {
    return `Снегурочка! Снегурочка! Снегурочка!`;
  }
}
newYear(`Дед Мороз`);
newYear('Снегурочка');

console.log(newYear('Дед Мороз'));
console.log(newYear('Снегурочка'));
