(()=>{

    class Employee{
        public name:string;
        protected company:string;
        private phone: number;

        constructor(name:string,company:string,phone: number){
            this.name=name;
            this.company=company;
            this.phone=phone;
        }

        printInfo():void{
            console.log(`Name: ${this.name}, Company: ${this.company}, Phone: ${this.phone}`);
        }
    }

    class Manager extends Employee{
        teamSize: number;

        constructor(name:string,company:string,phone: number,teamSize:number){
            super(name,company,phone);
            this.teamSize=teamSize;
        }
    }

})();