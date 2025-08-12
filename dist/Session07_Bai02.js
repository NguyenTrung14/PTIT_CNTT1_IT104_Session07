"use strict";
(() => {
    class Vehicle {
        constructor(name, id) {
            this.name = name;
            this.speed = 0;
            this.id = id;
        }
        slowDown(velocity) {
            this.speed -= velocity;
            if (this.speed < 0) {
                this.speed = 0;
            }
            console.log(`Da giam ${velocity} km/h`);
        }
        speedUp(velocity) {
            this.speed += velocity;
            console.log(`Da tang ${velocity} km/h`);
        }
        showSpeed() {
            console.log(`Toc do hien tai la: ${this.speed}`);
        }
        getName() {
            return this.name;
        }
        getId() {
            return this.id;
        }
    }
    class Bicycle extends Vehicle {
        constructor(name, id, gear) {
            super(name, id);
            this.gear = gear;
        }
        getGear() {
            return this.gear;
        }
    }
    const bicycle = new Bicycle("Xe dap thong nhat", "N1", 18);
    bicycle.slowDown(10);
    bicycle.showSpeed();
    bicycle.speedUp(20);
    bicycle.showSpeed();
    console.log(`Name: ${bicycle.getName()}, Id: ${bicycle.getId()}, Gear: ${bicycle.getGear()}`);
})();
