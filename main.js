let Student={
    name:"amina",
    age:20,
    course:"Data science"
} 
console.log(Student);

letcar={
    brand:tayota,
    model:corolla,
    years:2020
}
console.log(car)
let phone={
company:"samsung",
Storage:"128gb",
battery:"85%"
}
console.log(phone)
function Employee (name, salary, role){
    this.name=name;
    this.salary=salary;
    this.role=role;
}
emp1=new Employee("ahmed", 1200, "manager")
console.log(emp1)
emp2=new Employee("hassan", 1000, "hr")
console.log(emp2)
emp3=new Employee("ali", 800, "waiter")
console.log(emp3)
emp4=new Employee("hamdi", 1000, "receptionst")
console.log(emp4)

function product(productname, price,instock){
    this.productname=productname;
    this.price=price;
    this.instock=instock
}
productname1=new product("laptop" ,1200, "true")
console.log(productname1)
productname2=new product("computer" ,2000, "true")
console.log(productname2)
productname3=new product("headphone" ,200, "true")
console.log(productname3)
productname4=new product("phone" ,1000, "true")
console.log(productname4)
function book(title, basics,pages){
    this.title=title;
    this.basics=basics;
    this.pages=pages
}
book1=new boook("javascript" ,"john doe",250)
console.log(book1)
book2=new boook("python" ,"john",350)
console.log(book2)
 class Teacher{
constructor(name, subject , experience){
        this.name=name;
        this.subject=subject;
        this.experience=experience;
    }
}

teacher1= new Teacher("hassan",' python', 12);
console.log(teacher1)
teacher2= new Teacher("saliin",' java', 8);
console.log(teacher2)

class Bankacount{
    constructor(acccountnumber,ownername,balance){
        this.acccountnumber=acccountnumber;
        this.ownername=ownername;
        this.balance=balance;
    }
}
bankacount1=new Bankacount("AC12345" ,"abdirahman" ,3000)
console.log(bankacount1)
bankacount2=new Bankacount("AC126789" ,"hassan" ,2000)
console.log(bankacount2)
 class Animal {
    constructor(type, color, age) {
        this.type = type;
        this.color = color;
        this.age = age;
    }
   }

    Animal1=new Animal("cat", "black",  "3" ) 
   console.log(Animal1);
    Animal2=new Animal("goats", "white",  "6" ) 
   console.log(Animal1);
        
let  laptop = {
    brand: "Dell",
    ram: "8GB",
    price: 700
 } 
 console.log("Brand:", laptop.brand);

 laptop.ram = "16GB";

console.log("Updated Laptop:", laptop)
let user = {
    username: "Ali2025",
    email: "ali@example.com",
    age: 22
};


console.log("Old Email:", user.email);
user.email = "ali.new@example.com";
console.log(user);
let  room = {
    roomNumber: 105,
    price: 50,
    type: "Single"
};


console.log("Old Price:", room.price);

room.price = 40;

console.log(room);

let car = {
    brand: "Honda",
    model: "Civic",
    year: 2019
};


car.owner = "Omar"; 
car["last-service-date"] = "2025-01-01";

console.log(car);
let student = {
    name: "maryam",
    grade: "A",
    school: "afbaro acdemy"
};

student.age = 18;
student["favorite-subject"] = "Physics";

console.log(student);

let item = {
    itemName: "Milk",
    price: 2,
    category: "Food"
};

item.quantity = 30;
item["discount-percentage"] = 10;

console.log(item);
let menu = {
    burger: 5,
    pizza: 8,
    juice: 3
};

for (let item in menu) {
    console.log(item, ":", menu[item]);
}
let city = {
    population: 500000,
    mayor: "Hassan",
    area: "200 sq km"
};

for (let key in city) {
    console.log(key, ":", city[key]);
}
let schedule = {
    math: "8:00 AM",
    english: "10:00 AM",
    science: "1:00 PM"
};

for (let subject in schedule) {
    console.log(subject, ":", schedule[subject]);
}


let movie = {
    title: "Inception",
    duration: "2h 30m",
    rating: 9
};

let jsonString = JSON.stringify(movie);
console.log(jsonString);
let jsonData = '{"name":"Sara","age":25,"country":"Kenya"}';

let obj = JSON.parse(jsonData);

console.log(obj.name);
console.log(obj.age);
console.log(obj.country);
let weather = {
    temperature: 32,
    humidity: "70%",
    condition: "Sunny"
};

let json = JSON.stringify(weather);  
let finalObj = JSON.parse(json);      

console.log(finalObj);