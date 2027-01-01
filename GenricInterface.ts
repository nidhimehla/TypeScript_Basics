interface User {
    id: number;
    username: string;
    email: string;
}
interface Product {
    id: number;
    name: string;
    price: number;
}
interface Order {
    orderId: number;
    amount: number;
}
interface ApiResponse<T>{
    status: number;
    message: string;
    data : T
}
const loginResponse : ApiResponse<User> = {

    status : 200,
    message : "Login Successful",
    data :{
    id: 1,
    username: 'Nidhi',
    email: 'n@gmail.com' 
    }
};
const productResponse : ApiResponse<Product> = {
    status: 200,
    message: 'Product found',
    data : {
    id: 1,
    name: 'Ipad',
    price: 15000
    }
}
const orderResponse : ApiResponse<Order>={
    status: 200,
    message: "Order Placed",
    data : {
    orderId: 101,
    amount: 15000 
    }
}
console.log(loginResponse);
console.log(productResponse);
console.log(orderResponse);