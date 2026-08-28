setTimeout(() => {
    console.log("task completed");
}, 1000);

setTimeout(() => {
    console.log("web site open");
    
}, 500);

setTimeout(() => {
    console.log("click on web page");
    
}, 7);
 
async function suheer() {
    try {
        const response = await fetch("www.kumalamalasudheer123@gmail.com");
        const data = await response.json();

        console.log(data);

    }catch (error){
        console.log(error);
    }
    }
    

    function dotask(callback){
        callback();
    }


    function greet(name,callback) {
        console.log("hello"+name);
        callback();

    }
    
    greet("k.sudheer",()  => console.log("greet finished"));



   // function greet(name,callback) {
      //  console.log("hello"+name);
//callback();
    //}
    //greet("ravi", () => console.log("greet finished"));


    //function divide (a,b,callback) {
    //    if(b===0)callback("cannot divide by zero",null);
      //  else callback(null, a,b);

   // }
    // divide(10,0(err,result)) => {
       // if (error)console.log ("error:",error);
       // else console.log("result:",result);

    // }

    