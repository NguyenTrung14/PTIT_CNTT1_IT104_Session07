(()=>{

    class MenuItem{
        id: number;
        name: string;
        price: number;

        constructor(id: number,name: string,price: number){
            this.id=id;
            this.name=name;
            this.price=price;
        }
    }

    class Table{
        id:number;
        capacity:number;
        available: boolean;

        constructor(id:number,capacity:number,available: boolean){
            this.id=id;
            this.capacity=capacity;
            this.available=available;
        }
    }

    class Reservation{
        id: number;
        customerName: string;
        tableId: number;


        constructor(id: number,customerName: string,tableId: number){
            this.id=id;
            this.customerName=customerName;
            this.tableId=tableId;
        }
    }


    class Order{
        id: number;
        tableId: number;
        items: MenuItem[];

        constructor(id: number,tableId: number,items: MenuItem[]){
            this.id=id;
            this.tableId=tableId;
            this.items=items
        }

        getTotal():number{
            return this.items.reduce((total, item) => total + item.price, 0);
        }
    }


    class Restaurant{
        menu:MenuItem[]=[];
        tables:Table[]=[];
        reservations:Reservation[]=[];
        orders:Order[]=[];

        addMenuItem(item:MenuItem):void{
            this.menu.push(item);
        }

        addTable(table:Table):void{
            this.tables.push(table);
        }

        makeReservation(customerName:string,tableId:number):void{
            const table=this.tables.find(t=> t.id===tableId);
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

        placeOrder(tableId:number,items:MenuItem[]):void{
             const table=this.tables.find(t=> t.id===tableId);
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

        generateBill(tableId: number): void {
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
    restaurant.addTable(new Table(1,2,true));
    restaurant.addTable(new Table(2, 2,true));
    restaurant.makeReservation("Nguyen Van A", 1);
    restaurant.placeOrder(1, [restaurant.menu[0], restaurant.menu[1]]);
    restaurant.generateBill(1);

})();