// console.log(request,request.readyState);
// readyState 1 indicate it opened, 2 the headers_received,3 is loadinng and 4 it is done
// console.log(request.responseText) if condition is met 4 and 200 //it contains the response data; and status : 200 it is OK


const getdata=(resource,callback)=>{


const request=new XMLHttpRequest();
request.addEventListener('readystatechange',
()=>{
    

    if(request.readyState ===4  && request.status=== 200){
       //callback(request.responseText);//instead of calling a html file we can use a json server and then convert them into an object.
    const data=JSON.parse(request.responseText);
    callback(data)
   
    }
    else if(request.readyState ===4){
      callback('could not fetch data');
    }

})

request.open('GET',resource)
request.send();

}
console.log('first statement');
console.log('second statement')

getdata('https://qnaline.github.io/Hosting_firsttime/',(data)=>{
        console.log(data);
        getdata('https://qnaline.github.io/Hosting_firsttime/second_json.json',(data)=>{
            console.log(data);
            getdata('https://qnaline.github.io/Hosting_firsttime/third_json.json',(data)=>{
                console.log(data);
            })
        })

    }
);

console.log('Fourth statement following callback function');
console.log('fifth statement');
