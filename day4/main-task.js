window.alert("Welcome to my first site");
//1

let firstName=prompt("please, enter your first name");
document.write("Welcome dear "+firstName+"<br>");
//2

var mobilePhone=prompt("please, enter your mobile phone");//function prompt return a string value
if(mobilePhone.length==11) document.write("Your mobile is "+mobilePhone+"<br>");
//3

let birthYear=prompt("please, enter your birth year");
if(Number(birthYear)>2000) document.write("Your birth year is "+birthYear+"<br>");
let date=new Date(birthYear);
document.write("your age must be "+(2024-date.getFullYear())+"<br>");
//4

favColor=prompt("please, enter your favourite color");
// function allInfo(color)
// {
//     document.write(`<span style=color:${color}>Welcome dear ${firstName}</span><br>`);
//     document.write(`<span style=color:${color}>Your mobile is ${mobilePhone}</span><br>`);
//     document.write(`<span style=color:${color}>your age must be ${(2024-date.getFullYear())}</span><br>`);
// }
//  allInfo(favColor);
switch(favColor)
{
    case "red":
        document.write("<span style=\"color:red\">Welcome dear "+firstName+"</span><br>");
        document.write("<span style=\"color:red\">Your mobile is "+mobilePhone+"</span><br>");
        document.write("<span style=\"color:red\">your age must be "+(2024-date.getFullYear())+"</span><br>");
        break;
    case "blue":
        document.write("<span style=\"color:blue\">Welcome dear "+firstName+"</span><br>");
        document.write("<span style=\"color:blue\">Your mobile is "+mobilePhone+"</span><br>");
        document.write("<span style=\"color:blue\">your age must be "+(2024-date.getFullYear())+"</span><br>");
        break;
    case "green":
        document.write("<span style=\"color:green\">Welcome dear "+firstName+"</span><br>");
        document.write("<span style=\"color:green\">Your mobile is "+mobilePhone+"</span><br>");
        document.write("<span style=\"color:green\">your age must be "+(2024-date.getFullYear())+"</span><br>");
}
// //5

