let userName:string="semon";
let age:number=8;
let isEmployee:boolean=false;
let general:any=9;
general="semon";
console.log(userName,age,isEmployee,general);
//1

let tupleObject:{studentName:string, yearsOld:number, isSuccessful:boolean}=
{studentName:"semon", yearsOld:20, isSuccessful:true};
console.log(tupleObject);
let tupleArr:[string,number,boolean]=["semon", 30, false];
console.log(tupleArr);
//2

let mixed:(string|number|boolean)=false;//union
console.log(mixed);
mixed="semon";
console.log(mixed);
mixed=false;
console.log(mixed);
//3

type User={
    userName:string,
    age:number,
    address:string,
    location:string,
    phoneNumber:number,
    skills:string[],
    getName():string
}

let someUser:User={
    userName:"semon",
    age:20,
    address:"123 Main St",
    location:"New York",
    phoneNumber:1234567890,
    skills:["JavaScript","TypeScript","React"],
    getName():string{
        return this.userName;
    }
}
console.log(someUser.getName());
//4

function summation(num1:number, num2:number):number
{
    return num1+num2;
}

// let summation=(num1:number, num2:number):number=>num1+num2;
console.log(summation(10,20));
//5

function arrOfStrings(arr:string[]):string[]
{
    arr=arr.map(str => str.toUpperCase());
    return arr;
}
console.log(arrOfStrings(["a", "b", "c"]));
//6

function multiplication<T extends string|number>(num1:T, num2:T):number
{
    return num1*num2;
}

console.log(multiplication<number>(10,20));
//7 generic function

class employee
{
    userName:string;
    salary:number;
    isManager:boolean;
    jobTitle:string;
    constructor(userName:string, salary:number, isManager:boolean, jobTitle:string)
    {
        this.userName=userName;
        this.salary=salary;
        this.isManager=isManager;
        this.jobTitle=jobTitle;
    }
    getSalary()
    {
        return this.salary-0.14*this.salary;
    }
}
let employee2=new employee("hany", 70000, true, "CEO");
console.log(employee2.getSalary());
//8

function voided()
{
    console.log("this function doesn't return anything");
}

async function Data()
{
    let promise=await fetch("/api/users/employee");
    if(!promise.ok)
    {
        throw new Error("Error fetching data");
    }
    return await promise.json();
}

Data().then(data => console.log(data));
//9