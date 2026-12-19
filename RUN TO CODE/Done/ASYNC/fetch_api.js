//instead of using old way of xmlhttprequest we can use fetch_api 
//fetch returns a promise we get also resolved if link is mispelled
//response.json returns also a promise

fetch('https://qnaline.github.io/Hosting_firsttime/second_json.json').then(
    (response)=>{
        console.log('resolved',response);
        return response.json();
    }
).then(data=>console.log(data)).

catch(
    (reject)=>{
        console.log('rejected',reject);
    }
)