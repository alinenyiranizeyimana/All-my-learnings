import {useParams} from 'react-router-dom';
import useFetch from './useFetch';
import {useHistory}from'react-router-dom';
const Blogdetails = () => {

    const {id}=useParams();
    const {error,data:blog,isloading,setData:setblogs}= useFetch("http://localhost:8000/posts/"+id);
    const history=useHistory();
    const deletehandle=()=>{
      fetch('http://localhost:8000/posts/'+id,{
         method:'DELETE',
      }).then(()=>{
          history.push('/')
         //  window.location.replace('/');
      })
    }
    
    
    
    return ( 
        <div className='Blog_details'>
           {isloading&&<div>Loading...</div>}
           {error&& <div>{error}</div>}
           {blog && (
           <article>
            <p>{console.log(blog.title)}</p>
           <h3><small>{blog.title}</small></h3>
           <div>
           {blog.body}
           </div> 
           <button onClick={deletehandle}>DELETE</button>
           </article>
           )}
        </div>
     );
}
 
export default Blogdetails;