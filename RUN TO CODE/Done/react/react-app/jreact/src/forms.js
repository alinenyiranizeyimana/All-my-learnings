import { useState } from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
const Forms = () => {

    const [title,setTitle]=useState(' ');
    const[body,setBody]=useState('');
    const [author,setAuthor]=useState('Aline');
    const [isloading,setIsloading]=useState(false);
    const history=useHistory();

    function handleevents(e){
        e.preventDefault();
        // Exclude 'author' property if not needed
        const blog = { title, body};
        setIsloading(true);
            fetch("http://localhost:8000/posts",{
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(blog)
        }).then(() => {
            console.log("new blog added");
            setIsloading(false);
            // history.go(-1);
            history.push('/');
        })
    }
    

    return ( 
        <div className="form_input">
            <h2>Add a new blog</h2>
            <form action=" " onSubmit={handleevents}>
             <label>Blog Title:</label>
             <input type='text' required value={title} onChange={(e)=>setTitle(e.target.value)}/>
             <label>Blog body:</label>
             <textarea required value={body} onChange={(e)=>setBody(e.target.value)}></textarea>
             {/* <select value={author} onChange={(e)=>setAuthor(e.target.value)}>
                <option value="Aline">Aline</option>
                <option value="Queen">Queen</option>
             </select> */}
             {!isloading &&<button>Add Blog</button>}
             {isloading && <button disabled>Adding Blog....</button>}
            </form>
        </div>
     );
}
 
export default Forms;