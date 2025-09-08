class superHero {
  constructor(name) {
    this.name = name;
  }

  getName() {
    return this.name;
  }

  setName(name) {
    this.name = name;
  }
}

const hero = new superHero('batman')
console.log(hero);


module.exports = hero