import { userInfo } from "node:os"

type Status = "success" | "error" | "loading"

type ApiResponse = {
    status: Status
    data?: any
    error?: string
}

const handleResponse = (response: ApiResponse) => {
    if (response.status == 'success') {
        console.log(`Id: ${response.data.id}, Name: ${response.data.name}`);
    } else if (response.status == 'error') {
        console.log(`Data: ${response.error}`);
    } else (response.status == 'loading') 
    {
        console.log('Loading중...');
    }
}
handleResponse({
    status: 'success',
    data: {
        id: 1,
        name: 'alice'
    }
})
handleResponse({
    status: 'error',
    error: '잘못됐습니다'
})
handleResponse({
    status: 'loading'
})

type Shape = {
    area: () => number
}
type Circle = Shape & {
    radius: number
}

const circle: Circle = {
    radius: 5,
    area: function () {
        return Number((Math.PI * this.radius ** 2).toFixed(2))
    }
}
console.log(`Circle Area: ${circle.area()}`);

type Product = {
    id: number,
    name: string,
    price: number
}


const products: Product[] = [
    { id: 1, name: "Laptop", price: 1500 },
    { id: 2, name: "Mouse", price: 20 }]

const calculateTotall = (products: Product[]): number => {
    return products.reduce((sum, product) => sum + product.price, 0)
}

console.log(`Total Price: ${calculateTotall(products)}`);

type Person = { name: string };
type Account = { email: string };

// 두 타입을 조합하여 UserInfo 타입을 만드세요.
type UserInfo = Person & Account

const info: UserInfo = {
    name: "Kim",
    email: "kim@example.com"
};

