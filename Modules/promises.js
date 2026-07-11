function msg(google) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
         reject("GOOGLE page not found")
      }, 2000); 
    })
}
msg("google").then((res)=>{
    console.log(res);
    
}).catch((err)=>{
    console.log(err);
    
})
console.log("page reloading");

// function msg(chrome) {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//          resolve("page found")
//       }, 4000); 
//     })
// }
// msg("chrome").then((res)=>{
//     console.log(res);
    
// }).catch(()=>{
    
// })