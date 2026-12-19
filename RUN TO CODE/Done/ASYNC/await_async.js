//async is used to make normal fn to a promise function
//await stalls until code is resolved

// const promisefn= async ()=>{
//   const response= await fetch('https://qnaline.github.io/Hosting_firsttime/second_json.json');
//   const data= await response.json();
//   console.log(data);
// }
// promisefn();
//since mispelling in link in fetch resolve we have to throw our own error

const promisefn= async ()=>{
    const response= await fetch('https://qnaline.github.io/Hosting_firsttime/second_jsond.json');
    if(response.status !== 200){
        throw new Error('Not able to fetch data');
    }
    const data= await response.json();
    return data;
}
console.log('first');
console.log('second');
promisefn()
    .then(data=>console.log(data))
    .catch(err=>console.log('error:',err.message));
console.log('third');
console.log('fourth');
