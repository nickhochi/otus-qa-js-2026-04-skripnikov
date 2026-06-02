const person = {
  name: 'John',
  changeName(str) {
    this.name = str;
  }
  },

person.changeName('Sam');
console.log(person.name)
