var nam = "semon";
//type script is a superset of js and static-typed, unlike JS which is dynamic
var ag = 8;
console.log(userName, age, isEmployee);
//1
var student = "ahmed"; //set any type of data
//when we doesn't set a data type it set according to the initial value automatically
var arrayOfNums = [5, 7, 2, 9];
var arrayOfStrings = ["semon", "hany", "adly"];
var arrayOfBooleans;
arrayOfBooleans = [true, false, false, true];
//also we can set the type of each index of the array this method called (tuple)
var userDetails = { userName: "ahmed",
    age: 20,
    isStudent: true,
    subjects: ["Maths", "English", "Science"]
}; /*we mustn't set a data-type to the object, but we can set the type of each index.
we can use ? before the : of the properties that doesn't used in all objects and in the parameters of a function(except the first one)*/
//union
var mixedType = 5;
mixedType = "ahmed";
mixedType = true;
var num = 1;
var loggedIn = 1;
var employee1 = {
    id: 1,
    name: "ahmed",
    age: 20,
    department: "IT",
    salary: 5000,
    getName: function () {
        return this.name;
    }
};
var generic = function (param1, param2) {
    return param1.toString() + param2.toString();
};
console.log(generic(7, "Number"));
var fetchData = function (url) {
    return fetch(url).then(function (res) { return res.json; });
};
fetchData("/api/products");
fetchData("/api/users");
var direction;
(function (direction) {
    direction[direction["up"] = 6] = "up";
    direction[direction["down"] = 8] = "down";
    direction[direction["left"] = 3] = "left";
    direction[direction["right"] = 5] = "right";
})(direction || (direction = {}));
var move = direction.down;
var state;
(function (state) {
    state[state["success"] = 200] = "success";
    state[state["serverError"] = 500] = "serverError";
    state[state["notFound"] = 404] = "notFound";
})(state || (state = {}));
var status1 = state.notFound;
var prod = /** @class */ (function () {
    function prod(name, price) {
        this.name = name;
        this.price = price;
    }
    prod.prototype.get_name = function () {
        return this.name;
    };
    return prod;
}());
var prod1 = new prod("Iphone 16", 80000);
console.log(prod1.get_name());
//we convert the TS file into JS file(the command (tsc fileName)used in terminal for this case) then we link JS-file to HTML.
//npm stands for node packages manager
//the command tsc -w(watch) used to open a server that update converting the current ts file into js
//the command tsc --init used to create tsconfig file(directory containing ts files and some instructions)
//the command (node fileName) used to run the file on machine(terminal) without the need of browser
