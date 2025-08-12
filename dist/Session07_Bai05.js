"use strict";
(() => {
    class Account {
        constructor(id, userName, password, role) {
            this.id = id;
            this.userName = userName;
            this.password = password;
            this.isLogin = false;
            this.role = role;
        }
        login(userName, password) {
            if (this.userName !== userName || this.password !== password) {
                this.isLogin = false;
                console.log(`Sai ten tai khoan hoac mat khau`);
            }
            else {
                this.isLogin = true;
                console.log(`Dang nhap thanh cong`);
            }
        }
        logout() {
            if (this.isLogin === true) {
                console.log(`Dang xuat thang cong`);
                this.isLogin = false;
            }
        }
    }
    let Status;
    (function (Status) {
        Status["Active"] = "active";
        Status["Banned"] = "banned";
    })(Status || (Status = {}));
    class userAcc extends Account {
        constructor(id, userName, password, role, status) {
            super(id, userName, password, role);
            this.status = status;
        }
        login(userName, password) {
            if (this.status === "active") {
                if (this.userName !== userName || this.password !== password) {
                    this.isLogin = false;
                    console.log(`Sai ten tai khoan hoac mat khau`);
                }
                else {
                    this.isLogin = true;
                    console.log(`Dang nhap thanh cong`);
                }
            }
            else {
                console.log(`Tai khoan da bi khoa`);
            }
        }
    }
})();
