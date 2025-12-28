let nam:string="semon";
//type script is a superset of js and static-typed, unlike JS which is dynamic
let ag:number=8;
console.log(userName,age,isEmployee);
//1

let student:any="ahmed";//set any type of data
//when we doesn't set a data type it set according to the initial value automatically
let arrayOfNums:number[]=[5,7,2,9];
let arrayOfStrings:string[]=["semon","hany","adly"];
let arrayOfBooleans:boolean[];
arrayOfBooleans=[true,false,false,true];
//also we can set the type of each index of the array this method called (tuple)

let userDetails={userName:"ahmed",
    age:20,
    isStudent:true,
    subjects:["Maths","English","Science"]
}/*we mustn't set a data-type to the object, but we can set the type of each index.
we can use ? before the : of the properties that doesn't used in all objects and in the parameters of a function(except the first one)*/

//union

let mixedType: (number|string|boolean)=5;
mixedType="ahmed";
mixedType=true;
let num:1|-1=1;

type muchUsed=string|boolean;
//the keyword "type" used to set a type alias to reuse it in many variables
type isLoggedIn=1|0;
let loggedIn:isLoggedIn=1;

interface employee{
    id:number,
    name:string,
    age:number,
    department:string,
    salary:number,
    getName(): string
}

let employee1:employee={
    id:1,
    name:"ahmed",
    age:20,
    department:"IT",
    salary:5000,
    getName(){
        return this.name;
    }
}

const generic= <T extends number|string, X extends number|string>(param1 :T, param2: X):string => {
    return param1.toString()+param2.toString();
}

console.log(generic<number, string>(7 , "Number"));
//the generic function used to change the params types while calling


type product={
    id:number,
    name:string,
    price:number
}

type user={
    id:number,
    name:string,
    age:number
}

const fetchData= <T extends product|user> (url:string):T => {
    return fetch(url).then(res => res.json);
}
fetchData<product>("/api/products");
fetchData<user>("/api/users");


enum direction{
    up=6,
    down=8,
    left=3,
    right=5
}
let move:direction=direction.down;

enum state{
    success=200,
    serverError=500,
    notFound=404
}
let status1:state = state.notFound;


class prod{
    name:string;
    price:number;
    constructor(name:string, price:number){
        this.name=name;
        this.price=price;
    }
    get_name(){
        return this.name;
    }
}
let prod1=new prod("Iphone 16", 80000);
console.log(prod1.get_name());

//we convert the TS file into JS file(the command (tsc fileName)used in terminal for this case) then we link JS-file to HTML.
//npm stands for node packages manager
//the command tsc -w(watch) used to open a server that update converting the current ts file into js
//the command tsc --init used to create tsconfig file(directory containing ts files and some instructions)
//the command (node fileName) used to run the file on machine(terminal) without the need of browser