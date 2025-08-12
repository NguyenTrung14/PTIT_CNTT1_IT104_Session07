"use strict";
(() => {
    class Account {
        constructor(id, userName, password, isLogin, role) {
            this.id = id;
            this.userName = userName;
            this.password = password;
            this.isLogin = isLogin;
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
        constructor(id, userName, password, isLogin, role, status) {
            super(id, userName, password, isLogin, role);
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
    class adminAcc extends Account {
        constructor(id, userName, password, isLogin, role, users) {
            super(id, userName, password, isLogin, role);
            this.users = users;
        }
        banUser(userId) {
            const user = this.users.find(u => u.id === userId);
            if (user) {
                user.status = Status.Banned;
                console.log(`Cam tai khoan thanh cong`);
            }
            else {
                console.log(`Khong tim thay tai khoan trung id da nhap vao`);
            }
        }
    }
})();
