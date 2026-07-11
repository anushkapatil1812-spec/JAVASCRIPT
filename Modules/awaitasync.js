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
