(()=>{

    class Vehicle{
        protected name: string;
        protected speed: number;
        protected id: string;


        constructor(name:string, id:string){
            this.name=name;
            this.speed=0;
            this.id=id;
        }

        slowDown(velocity:number):void{
            this.speed -=velocity;
            if(this.speed<0){
                this.speed=0;
            }
            console.log(`Da giam ${velocity} km/h`);
        }

        speedUp(velocity:number):void{
            this.speed +=velocity;
            console.log(`Da tang ${velocity} km/h`);
        }

        showSpeed():void{
            console.log(`Toc do hien tai la: ${this.speed}`);
        }

        getName():string{
            return this.name;
        }

        getId():string{
            return this.id;
        }
    }

    class Bicycle extends Vehicle{
        private gear:number;

        constructor(name:string, id:string,gear:number){
            super(name,id);
            this.gear=gear;
        }

        getGear():number{
            return this.gear;
        }
    }

    const bicycle=new Bicycle("Xe dap thong nhat","N1",18);
    bicycle.slowDown(10);
    bicycle.showSpeed();
    bicycle.speedUp(20);
    bicycle.showSpeed();
    console.log(`Name: ${bicycle.getName()}, Id: ${bicycle.getId()}, Gear: ${bicycle.getGear()}`);
    

})();