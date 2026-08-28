let tempeature = 25;
if (tempeature>=30) {
    console.log("it'shot out side !");

}else{
    console.log("weather is nice");
}


let marks =85;
if (marks >= 90){

    console.log("grade a");

}else if (marks >=75){
    console.log("grade b");

}else{
    console.log("grade c");
}

let usertype="admin";
let isactive=true;
if (usertype === "admin"){

    if (isactive){

        console.log("admin is active");

    }else {

        console.log("admin is inactive");
    }
   }
   

   for (let i=1; i<=5;i++){
    console.log("count:"+i);
   }


   for (let i=1; i<=15;i++){
    console.log("count:"+i);
   }

   let i=1;
   while(i<=5){
    console.log("number:"+i);
    i++;
   }




let x=0;
do {
    console.log("value:"+x);
    x++;
}while(x<3);



let fruits =["apple","banana","orange","grapes"];
for(let fruit of fruits){
    console.log(fruit);

}

let  person={ name:"alience",age:25,city:"anantapur"}
for (let key in person){
    console.log(key+":person[key]")

}

let mobiles=["karbon","vivo","mi","moto"]
for(let key in mobiles){
    console.log(key+":mobiles[key]")
}

let products=["laptop","mobile","watch","tablet"]
 for(let i=0;i<products.length;i++){
    console.log("product ${i+1}:${products[i]}");

 }




0,1,2,3,4,5,6,7,8,9
start=0;
end=9;


start=0;
console.log(start++);
start++;
console.log(start++);
start++;
console.log(start++);
start++;
console.log(start++);
start++;
console.log(start++);
start++;
console.log(start++);
start++;
console.log(start++);
start++;
console.log(start++);


start=9;
console.log(start--);
start--;
console.log(start--);
start--;
console.log(start--);
 start--;
console.log(start--);
 start--;
console.log(start--);
 start--;
console.log(start--);
 start--;
console.log(start--);
 start--;
console.log(start--);
 start--;
console.log(start--);
 start--;
console.log(start--);
 
 for (let j=0; j<=9; j++) {
     console.log(j);
 }