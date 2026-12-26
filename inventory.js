const products = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    stock: 5
  },
  {
    id: 2,
    name: "Mouse",
    price: 500,
    stock: 4
  },
  {
    id: 3,
    name: "Keyboard",
    price: 1500,
    stock: 10,
  },
  {
    id: 4,
    name: "Monitor",
    price: 12000,
    stock: 0
  },
  {
    id: 5,
    name: "Headphones",
    price: 2000,
    stock: 0
  }
];


//writing code for getting the elements whoes stock is greater than zero 
if(Array.isArray(products)){
    console.log(Array.isArray(products));

const availableProducts = products.filter(products => products.stock > 0);

console.log("the available products are :",availableProducts);


// get only names of availables products 

const availableProductsNames = availableProducts.map(availableProducts => availableProducts.name);

console.log("the names of Available products:",availableProductsNames);


//Get available products whose price is greater than ₹1,000.

const availableproductsGetterthan1000 = availableProducts.filter(availableProducts => 
    availableProducts.price >1000);
    const namesofhigher = availableproductsGetterthan1000.map(product =>
        product.name
    );

console.log("Available product price getter than 1000:",namesofhigher);


const productid3 =  products.find(item => item.id === 3);


// item is temporary name parameter assign to that current element of the array 

console.log("the product having id 3 :",productid3);


//calculating total inventory value 

const value = products.map(product => product.price*product.stock);
const totalInventoryValue = value.reduce((result,price) => 
    (result+price * products.stock),0);

console.log("The total value of Inventory is :" ,totalInventoryValue);

}else{
    console.log("data is missing or undefine not an array")
}