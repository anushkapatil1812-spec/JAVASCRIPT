// // callback hell
// function login(add) {
//     console.log("login");
//     add(function order(){
// console.log("order");
//     })
// }
// login(function addtocart(b){
//  console.log("piza added");
//  b();
// })


// promises
// function order(food) {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//          reject("piza not delivered")
//       }, 4000); 
//     })
// }
// order("pizza").then((res)=>{
//     console.log(res);
    
// }).catch((err)=>{
//     console.log(err);
    
// })
//  console.log("watch TV");
 


// async await
function getUser(id) {
    return new Promise((resolve, reject) => {
        if(id<=10){
            resolve("User with id:"+id+ "found");
        }else{
            reject("User not found");
        }
    })
}
console.log("start");
async function fetchData(){
    try{
    const data=await getUser(30);
    console.log(data);
    }catch(err){
        console.log(err);
        
    }
}
fetchData()

console.log("end");
