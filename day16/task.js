var userName = "semon";
var age = 8;
var isEmployee = false;
console.log(userName, age, isEmployee);
//1
var tupleObject = { studentName: "semon", yearsOld: 20, isSuccessful: true };
console.log(tupleObject);
var tupleArr = ["semon", 30, false];
console.log(tupleArr);
//2
var mixed = 5; //union
console.log(mixed);
mixed = "semon";
console.log(mixed);
mixed = false;
console.log(mixed);
var someUser = {
    userName: "semon",
    age: 20,
    address: "123 Main St",
    location: "New York",
    phoneNumber: 1234567890,
    skills: ["JavaScript", "TypeScript", "React"],
    getName: function () {
        return this.userName;
    }
};
console.log(someUser.getName());
//4
function summation(num1, num2) {
    return num1 + num2;
}
// let summation=(num1:number, num2:number):number=>num1+num2;
console.log(summation(10, 20));
//5
function arrOfStrings(arr) {
    arr = arr.map(function (str) { return str.toUpperCase(); });
    return arr;
}
console.log(arrOfStrings(["a", "b", "c"]));
//6
// function multiplication<T extends string|number>(num1:T, num2:T):number
// {
//     return num1*num2;
// }
// console.log(multiplication<number>(10,20));
//7 generic function
var employee = /** @class */ (function () {
    function employee(userName, salary, isManager, jobTitle) {
        this.userName = userName;
        this.salary = salary;
        this.isManager = isManager;
        this.jobTitle = jobTitle;
    }
    employee.prototype.getSalary = function () {
        return this.salary - 0.14 * this.salary;
    };
    return employee;
}());
var employee2 = new employee("hany", 70000, true, "CEO");
console.log(employee2.getSalary());
//8
