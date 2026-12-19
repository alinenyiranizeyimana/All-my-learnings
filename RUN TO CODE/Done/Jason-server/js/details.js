//URLSearchParams is a built-in JavaScript object that allows you to work with the query string of a URL.

const detail=document.querySelector('.details');
const delete_blog=document.querySelector('.delete');

const id= new URLSearchParams(window.location.search).get('id');
const renderdetails=async ()=>{
    const response= await fetch('http://localhost:3000/posts/'+id);
    const post= await response.json();

    const sample=`
    <div class='details_selected'>
    <h2>${post.title}</h2>
    <p class='details_body'>${post.body}</p>
    </div>
    `
    detail.innerHTML=sample;
}

delete_blog.addEventListener('click', async (e)=>{
   const response=await fetch('http://localhost:3000/posts/'+id,
   {
    method:'DELETE'
   })
   window.location.replace('/index.html');
})



window.addEventListener('DOMContentLoaded',()=>renderdetails());