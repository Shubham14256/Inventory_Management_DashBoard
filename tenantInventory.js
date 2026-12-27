const companies = [
    { id: "T001", name: "FreshMart" },
    { id: "T002", name: "UrbanStore" }
];

const currentUser = {
    id: 101,
    name: "Rahul",
    role: "Manager",
    tenantId: "T001"
};

const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        stock: 5,
        tenantId: "T001"
    },
    {
        id: 2,
        name: "Mouse",
        price: 500,
        stock: 4,
        tenantId: "T002"
    },
    {
        id: 3,
        name: "Keyboard",
        price: 1500,
        stock: 10,
        tenantId: "T001"
    },
    {
        id: 4,
        name: "Monitor",
        price: 12000,
        stock: 2,
        tenantId: "T002"
    },
    {
        id: 5,
        name: "Headphones",
        price: 2000,
        stock: 0,
        tenantId: "T001"
    }
];


const curlguser = currentUser.name;
console.log("Logged in user:",curlguser);

const curlgusertenantId = currentUser.tenantId;

const curlgusercompany = companies.find( (company) => {
    

        return curlgusertenantId === company.id;

    });
  
    if(curlgusercompany){
        console.log("company:",curlgusercompany.name);
    } else {
    console.log("Company not found");
   }


   //total products belongin to that company 


 const companyProducts = products.filter(items => items.tenantId === currentUser.tenantId);
 
 console.log("Total Company Products Count:",companyProducts.length);
 
 //calculate available products in company 

 const availableProducts = companyProducts.filter(items => items.stock > 0);
 
 console.log("Available Products:",availableProducts.length);
 
 const availableProductNames = availableProducts.map(items => items.name);
 console.log("Available Products Names:",availableProductNames);


 const totalInventoryValue = availableProducts.reduce((result,count) => result+count.price*count.stock,0);
 console.log(totalInventoryValue);







