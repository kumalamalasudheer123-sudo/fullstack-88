console.log("start")
console.log("process")
console.log("end")


console.log("start")
setTimeout(() => {
    console.log("async talk")

}, 2000)

 console.log("end")



 console.log("start")
 setTimeout(() =>{
    console.log("async talk")

 },5000)
 console.log("end")


 function greet (name ,callback) {
    console.log("hello"+name)
    callback()
 }
 function welcome(){
    console.log("welcome to javascripit")
 }
 greet("sai",welcome)



 function greet (name,callback){
    console.log("welcome to party")
 }
 greet("sudheer",welcome)

 function calculate(a,b, operation) {
    return operation(a,b)
 }

function  add(x,y){
    return x+y
}
 function multiply(x,y){
    return x * y
 }
  console.log(calculate(5,3,add))
  console.log(calculate(5,3, multiply))


  function getuser(){
    let data;
    fetch ( "https://dummyjson.com/user")
    .then(response => response.json())
    .then(reesult =>  {

    })
    .catch(error => {

     console.log(error)
  })
  return data;
}
console.log(getuser())


function getuser(){
    let data;
    fetch ( "https://dummyjson.com/user")
    .then(response => response.json())
    .then(reesult =>  {

    })
    .catch(error => {

     console.log(error)
  })
  return data;
}
console.log(getuser())


function greet (name,callback){
    console.log("hello"+name);
    callback();
}
function saybye(){
    console.log("goodbye!");
}
greet("john",saybye);


function fetchdata(callback) {
    setTimeout(() =>{
        console.log("data fetched");
        callback();
    },1000);

}
fetchdata(() => console.log("process")



