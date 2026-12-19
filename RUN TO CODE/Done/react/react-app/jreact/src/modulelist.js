//alternative way to use props
import {Link} from 'react-router-dom'
const Module=({blogs,title})=>{

return(
    <div className="blog-list">
        <h2>{title}</h2>
        {blogs.map((blogprinting)=>(
            <div className="blog-preview" key={blogprinting.id}>
                <Link to={`/blogs/${blogprinting.id}`}>
                <h1>{blogprinting.title}</h1>
                <p>There are details </p>
                </Link>
              
        </div>
        )
        )}
    </div>
);
}
export default Module;


// const Module=(props)=>{
// const blogs=props.listtotransfer;
// const headtitle=props.headoftitle;
    // return(
        // <div className="list">
        //     <h2>{headtitle}</h2>
        //     {blogs.map((blogprinting)=>(
        //         <div className="blog-preview" key={blogprinting.id}>
        //             <h1>{blogprinting.title}</h1>
        //             <p>written by {blogprinting.author}</p>
        //     </div>
        //     )
        //     )}
        // </div>
//     )
// }
// export default Module;