

//to dynamically change a text from alredy existed text we can import
import {useState} from 'react';
const User=()=>{

//we have to define how setname function will perform

const [name,setName]=useState();
const handleclick=()=>{
    setName('Queen')
}

return(
<div className="stack">
    <p>your name is {name}</p>
    <button onClick={handleclick}>checkname</button>
</div>


);
}
export default User;