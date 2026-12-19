//Promises acts as a pending stage to be accepted or rejected
//response and reject are predefined method
//to access the data passed into the promise we have to use then method
//preventing callback hell which defines how things will be ordered 
//=>we use chaining promises and we use one catch for rejection

const getdata=(resource)=>{
  return new Promise((response,reject)=>{
    const request=new XMLHttpRequest();
    request.addEventListener('readystatechange',
    ()=>{
    if(request.readyState ===4  && request.status=== 200){
      const data=JSON.parse(request.responseText);
      response(data);
    }
    else if (request.readyState==4){
      reject('error while fetching data')
    }
    });
    request.open('GET',resource);
    request.send();
 });
};

getdata('https://qnaline.github.io/Hosting_firsttime/').then((result) => {
   console.log(result); 
   return getdata('https://qnaline.github.io/Hosting_firsttime/second_json.json');
}).then(data=>{
    console.log('second promise:',data); 
    return getdata('https://qnaline.github.io/Hosting_firsttime/third_json.json')
     }
    ).then(data=>{
        console.log('third promise',data);
    })
.catch((err) => {
    console.log(err);
});