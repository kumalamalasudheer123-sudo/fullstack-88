function fetchdata(callback){
    setTimeout(()=>{
        console.log ("data fetched");
        callback();

    },1000);

}
fetchdata(() => console.log("process completed"));