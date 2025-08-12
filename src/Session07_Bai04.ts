(()=>{

    abstract class Person{
        name:string;

        constructor(name:string){
            this.name=name;
        }

        abstract displayInfo():void;
    }

    class Student extends Person{
        id:string;

        constructor(name:string,id:string){
            super(name);
            this.id=id;
        }

        displayInfo(): void {
            console.log(`Name: ${this.name}, Id: ${this.id}`);
        }
    }

    class Teacher extends Person{
        subject:string;

        constructor(name:string,subject:string){
            super(name);
            this.subject=subject;
        }

        displayInfo(): void {
            console.log(`Name: ${this.name}, Subject: ${this.subject}`);
        }
    }

})();