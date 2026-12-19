import { useState,useEffect } from "react";
import Module from "./modulelist";
import useFetch from "./useFetch";
const List=()=>{

const [name,setName]=useState('cressy');

//importing custom hook

const {error,data:blogs,isloading,setData:setblogs}= useFetch("http://localhost:8000/posts");


//useEffect to fetch data from json file

   

//print this list we will use map method using a different module to allow reuse
//to add another element to pass
//to reuse codes
return(
<div className="list">
  {error&&<div>{error}</div>}
  {isloading&& <div>Loading...</div>}
{blogs&& <Module blogs={blogs} title="All blogs"/>}
{/* <Module blogs={blogs.filter((blog)=>blog.author==="Queen")} title="Queen's blogs" deleteBlogs={deleteBlogs}/> */}
<button onClick={()=>setName("Aubine")}>change</button>
<p>{name}</p>
</div>
);
{/* <div className="list">
    {blogs.map((blogprinting)=>(
        <div className="blog-preview" key={blogprinting.id}>
            <h1>{blogprinting.title}</h1>
            <p>written by {blogprinting.author}</p>
            </div>
    )
    )}
    </div> */}

}
export default List;