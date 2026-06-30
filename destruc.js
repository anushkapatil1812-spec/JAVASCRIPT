let arr=[10,[20,30],[50,60,[70,80]]]

let[a,b,[c1,c2,[d1,d2]]]=arr;
console.log(d2);

let obj={
    key1:"val1",
    key2:{
        key3:"val3",
        key4:"val4"
    }
}

let {key1,key2:{key3,key4}}=obj
console.log(key4);
