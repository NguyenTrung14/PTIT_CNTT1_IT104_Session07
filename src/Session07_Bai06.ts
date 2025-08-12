(()=>{

    class Account{
        id:string;
        userName:string;
        password:string;
        isLogin:boolean;
        role:string;

        constructor(id:string,userName:string,password:string,isLogin:boolean,role:string){
            this.id=id;
            this.userName=userName;
            this.password=password;
            this.isLogin=isLogin;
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

        constructor(id:string,userName:string,password:string,isLogin:boolean,role:string,status:Status){
            super(id,userName,password,isLogin,role);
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

    class adminAcc extends Account{
        users: userAcc[];

        constructor(id:string,userName:string,password:string,isLogin:boolean,role:string,users:userAcc[]){
            super(id,userName,password,isLogin,role);
            this.users=users;
        }

        banUser(userId:string):void{
            const user=this.users.find(u=>u.id===userId);
            if(user){
                user.status=Status.Banned;
                console.log(`Cam tai khoan thanh cong`);
            }else{
                console.log(`Khong tim thay tai khoan trung id da nhap vao`);
            }
        }
    }

})();