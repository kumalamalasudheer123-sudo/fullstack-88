function greet (name,callback){
    console.log("hello "+name);
    callback();
}
function saybye(){
    console.log("goodbye!");

}
greet("john",saybye);



function greet (name,callback){
console.log ("hello" +name);
callback();
}
function saybye(){
   console.log("goodbye!");

}

greet ("john",saybye);



// mid-level+senior-level

promise.all([
    fetchuser(),
    fetchorder(),
fetchnotifications()
]).then([user, onder , Notifications,]) =>{
    console.log(user,ondragover,notification);
    
}
