// to prevent webpage to reload when submit button is clicked

const form=document.querySelector('form');

const createblog=async (e)=>{
    e.preventDefault();

    const document={
        title:form.title.value,
        body:form.body.value,
        likes:0
    }
    // to push content into a web link
    await fetch('http://localhost:3000/posts',{
        method: 'POST',
        body:JSON.stringify(document),
        headers:{'content-Type':'application/json'}
        });
    
    window.location.replace('/index.html');
}


form.addEventListener('submit',createblog);