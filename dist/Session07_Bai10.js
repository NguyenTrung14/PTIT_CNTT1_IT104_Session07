"use strict";
(() => {
    class MenuItem {
        constructor(id, name, price) {
            this.id = id;
            this.name = name;
            this.price = price;
        }
    }
    class Table {
        constructor(id, capacity, available) {
            this.id = id;
            this.capacity = capacity;
            this.available = available;
        }
    }
    class Reservation {
        constructor(id, customerName, tableId) {
            this.id = id;
            this.customerName = customerName;
            this.tableId = tableId;
        }
    }
    class Order {
        constructor(id, tableId, items) {
            this.id = id;
            this.tableId = tableId;
            this.items = items;
        }
        getTotal() {
            return this.items.reduce((total, item) => total + item.price, 0);
        }
    }
    class Restaurant {
        constructor() {
            this.menu = [];
            this.tables = [];
            this.reservations = [];
            this.orders = [];
        }
        addMenuItem(item) {
            this.menu.push(item);
        }
        addTable(table) {
            this.tables.push(table);
        }
        makeReservation(customerName, tableId) {
            const table = this.tables.find(t => t.id === tableId);
            if (!table) {
                console.log(`Khong tim thay ban voi id ${tableId}`);
                return;
            }
            if (!table.available) {
                console.log(`Ban ${tableId} da duoc dat`);
                return;
            }
            table.available = false;
            const reservation = new Reservation(this.reservations.length + 1, customerName, tableId);
            this.reservations.push(reservation);
            console.log(`Da dat ${tableId} cho ${customerName}`);
        }
        placeOrder(tableId, items) {
            const table = this.tables.find(t => t.id === tableId);
            if (!table) {
                console.log(`Khong tim thay ban voi id ${tableId}`);
                return;
            }
            if (table.available) {
                console.log(`Ban ${tableId} chua duoc dat khong the goi mon`);
                return;
            }
            const order = new Order(this.orders.length + 1, tableId, items);
            this.orders.push(order);
            console.log(`Dat mon thanh cong`);
        }
        generateBill(tableId) {
            const tableOrders = this.orders.filter(order => order.tableId === tableId);
            if (tableOrders.length === 0) {
                console.log(`Ban ${tableId} chua goi mon`);
                return;
            }
            const total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
            console.log(`Tong hoa don ban ${tableId}: ${total.toLocaleString()} VND`);
            this.orders = this.orders.filter(order => order.tableId !== tableId);
            const table = this.tables.find(t => t.id === tableId);
            if (table) {
                table.available = true;
            }
        }
    }
    const restaurant = new Restaurant();
    restaurant.addMenuItem(new MenuItem(1, "Pho bo", 50000));
    restaurant.addMenuItem(new MenuItem(2, "Bun cha", 45000));
    restaurant.addTable(new Table(1, 2, true));
    restaurant.addTable(new Table(2, 2, true));
    restaurant.makeReservation("Nguyen Van A", 1);
    restaurant.placeOrder(1, [restaurant.menu[0], restaurant.menu[1]]);
    restaurant.generateBill(1);
})();
