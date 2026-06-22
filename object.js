//  object-it is used to store data
// 1.curly braces-key value pair

// let watch={
//     cname:"Titan",
//     price:5000,
//     warranty:"1 year"
// }
// console.log(watch);
// console.log(" WATCH PRICE:"+watch.price);
// let bname
let book={
    bname:"abc",
    author:"lm",
    price:[100,200,400],
    info: function(){

    }
 }
// // "hello" 'hello' template literals
// // 2.using object keyword
// let student=new Object();
// student.Object
// // using function constructor
// function employee(id,name,sal){
//     this.id=id;
//     this.name=name;
//     this.sal=sal;
// }
// let emp1=new employee(1,"geeta",6000)
// console.log(emp1);

// iterate a obj

let stu={
    name:"rahul",
    rollno:1,
    marks:89.90,
    grade:"A"
}
console.log(stu);
// for in loop

for(let key in stu){
    console.log(`${key}:${stu[key]}`);
    
}