"use strict";
(() => {
    class Person {
        constructor(name) {
            this.name = name;
        }
    }
    class Student extends Person {
        constructor(name, id) {
            super(name);
            this.id = id;
        }
        displayInfo() {
            console.log(`Name: ${this.name}, Id: ${this.id}`);
        }
    }
    class Teacher extends Person {
        constructor(name, subject) {
            super(name);
            this.subject = subject;
        }
        displayInfo() {
            console.log(`Name: ${this.name}, Subject: ${this.subject}`);
        }
    }
})();
