// set time out does not block the code following it to not be executed
// Asynchronize if you are downloading a movie once it is not done yet 
// so that you can watch it  you can be listening to your music

console.log('3');
console.log('5');
setTimeout
    (()=>{
        console.log('the asynchronize method');
    },2000);

    // following codes will be executed first then after 2 seconds then settimeout will be executed
console.log('6');
console.log('7');