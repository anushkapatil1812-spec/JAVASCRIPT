//4*4 square
// var ptr=""
// for(i=1;i<=4;i++){
//     for(j=1;j<=4;j++){
//         ptr+="*"
//     }
//     ptr+="\n"
// }
// console.log(ptr);

//half rignt triangle

// for(i=1;i<=4;i++){
//     for(j=1;j<=i;j++){
//         ptr+="*"
//     }
//     ptr+="\n"
// }
// console.log(ptr);

//reverse half triangle

// for(i=1;i<=4;i++){
//     for(j=4;j>=i;j--){
//         ptr+="*"
//     }
//     ptr+="\n"
// }
// console.log(ptr);

//DIAMOND
// for(i=1;i<=6;i++){
//      for(j=5;j>=i;j--){
//          ptr+=" "
//     }
//      for(k=1;k<=i*2-1;k++){
//         ptr+="*"
//      }
//      ptr+="\n"
//  }
//  for(i=1;i<=6;i++){
//      for(j=1;j<=i;j++){
//          ptr+=" "
//     }
//      for(k=9;k>=i*2-1;k--){
//         ptr+="*"
//      }
//      ptr+="\n"
//  }
//  console.log(ptr);

//half left triangle

// for(i=1;i<=4;i++){
//      for(j=3;j>=i;j--){
//          ptr+=" "
//     }
//      for(k=1;k<=i;k++){
//         ptr+="*"
//      }
//      ptr+="\n"
//  }
//  console.log(ptr);

//triangle
var ptr=""
for(i=1;i<=4;i++){
     for(j=4;j>=i;j--){
         ptr+=" "
    }
     for(k=1;k<=i*2-1;k++){
        ptr+="*"
     }
     ptr+="\n"
 }
 console.log(ptr);
 
// var ptr=""
// for(i=1;i<=7;i++){
//     for(j=1;j<=5;j++){
//         if(i==1||i==4||(j==1)||(j==5))
//             ptr+="*"
//         else
//             ptr+=" "
//     }
//     ptr+="\n"
// }
// console.log(ptr);