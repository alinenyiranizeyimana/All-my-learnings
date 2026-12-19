const arrays=[1,2,3,4,5];
const sum=arrays.reduce((p,c)=>{
    return p+c;
},0);
console.log(sum);