(()=>{

    class Account{
        id:string;
        userName:string;
        password:string;
        isLogin:boolean;
        role:string;

        constructor(id:string,userName:string,password:string,role:string){
            this.id=id;
            this.userName=userName;
            this.password=password;
            this.isLogin=false;
            this.role=role;
        }

        login(userName:string,password:string):void{
            if(this.userName!== userName || this.password!==password){
                this.isLogin=false;
                console.log(`Sai ten tai khoan hoac mat khau`);
            }else{
                this.isLogin=true;
                console.log(`Dang nhap thanh cong`);
            }
        }

        logout():void{
            if(this.isLogin===true){
                console.log(`Dang xuat thang cong`);
                this.isLogin=false;
            }
        }
    }

    enum Status{
        Active="active",
        Banned="banned"
    }

    class userAcc extends Account{
        status:Status;

        constructor(id:string,userName:string,password:string,role:string,status:Status){
            super(id,userName,password,role);
            this.status=status;
        }

        login(userName:string,password:string):void{
            if(this.status==="active"){
                if(this.userName!== userName || this.password!==password){
                    this.isLogin=false;
                    console.log(`Sai ten tai khoan hoac mat khau`);
                }else{
                    this.isLogin=true;
                    console.log(`Dang nhap thanh cong`);
                }
            }else{
                console.log(`Tai khoan da bi khoa`);        
            }
        }
    }

})();