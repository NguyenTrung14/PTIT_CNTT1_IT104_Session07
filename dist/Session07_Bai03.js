"use strict";
(() => {
    class Animal {
        constructor(name) {
            this.name = name;
        }
        printName() {
            console.log(`Name: ${this.name}`);
        }
    }
    class Cat extends Animal {
        makeNoise() {
            console.log(`Meo meo`);
        }
    }
    class Dog extends Animal {
        makeNoise() {
            console.log(`Gau gau`);
        }
    }
    const cat = new Cat("Milo");
    const dog = new Dog("Boo");
    cat.printName();
    cat.makeNoise();
    dog.printName();
    dog.makeNoise();
})();
