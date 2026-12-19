import {Link} from 'react-router-dom';
const Navbar=()=>{
    return(
        <nav className="navbar">
            <h1>React project</h1>
        
        
        <div className="links" >

       {/* <div className="links" style={{
            color:'Blue',
            backgroundColor:"grey",
        }}>  */}


        {/* We are making a router to take the request instead of server so we have to use Link to instead of a  href */}
            <Link to="/">home</Link>
            <Link to="/create">Add Blog</Link> 
            <Link to='/log'>log in</Link>
        </div>
        </nav>
    );
}
export default Navbar;