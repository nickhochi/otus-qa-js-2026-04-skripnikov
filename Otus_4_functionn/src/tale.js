function kolobok(character) {
  if (character === 'grandfather') {
    console.log('я от дедушки ушел');
  } else if (character === 'rabbit') {
    console.log('я от зайца ушел');
  } else if (character === 'fox') {
    console.log('меня съели');
  }
}

kolobok('grandfather');
kolobok('rabbit');
kolobok('fox');

function newYear(dadOrGranddaughter) {
  if (dadOrGranddaughter === 'dad') {
    console.log(`"Дед Мороз! Дед Мороз! Дед Мороз!"`);
  } else if (dadOrGranddaughter === 'granddaughter') {
    console.log(`"Снегурочка! Снегурочка! Снегурочка!"`);
  }
}
newYear(`dad`);
newYear('granddaughter');
