const Home=()=>{

//to handle click events we can't use brackets in calling this function because we want it to call it when a user clicks
//if you want to pass a value you can use the other function below
//to get an events you can use e it is predefined
const handleClick=(events)=>{
    console.log('hello people',events);
}
const handleClickwithvalue=(name,e)=>{
    console.log("hello",name,e.target);
}


    return(
        <div className="home">
         <p> This is a homepage  </p>
         <button onClick={handleClick}>click</button>
         <button onClick={
            (e)=>handleClickwithvalue('Aline',e)
         }>click again</button>
        </div>
        
    );
}
export default Home;