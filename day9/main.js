/*prompt and alert functions are sync(syncronous) blockable by the timeمتزامن .
while the function setTimeout is asyncronous(async) blockabless by the time so (while execution of the file) it go to web API while other functions are executed in call stack(with exec.context)
and after it's time finishes it go to a queque untill all the functions in call stack are executed*/
/*API(application program interface)it's a mean of communication between front-end and back-end while designing the website
where a request send from front-end to back-end including the URL of the site end with /id of the requested data and the attribute method:GET(getting data),
PUT(to add new element into backend), PATCH(to add an attribute of an element into backend), DELETE or POST(sending data),
in case the method is post the request include body:{} also. then a response come from the server(back-end) including body:{...} and status:...(represent the type of problem)
(200=>ok  500=>server error  404=>NOT found 401=>unauthorized*/
 var xhr=new XMLHttpRequest();
 xhr.open("GET","https://jsonplaceholder.typicode.com/users");
 xhr.send();
 xhr.addEventListener("readystatechange", function(){
    
 })