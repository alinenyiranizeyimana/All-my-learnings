// A custom hook to make code reusable
import { useState,useEffect } from "react";


const useFetch=(url)=>{
//To create a state for displaying fetched data
const [data,setData]=useState(null);
//creating a usestate that will be displayed once fetching is not done 
const [isloading, setisloading]=useState(true);
//to print errors on a webpage 
const [error, seterror]=useState(null);

    useEffect(() => {
      const abortcount=new AbortController();
        setTimeout(() => {
          fetch(url,{signal: abortcount.signal})
          .then((res) => {
            if (!res.ok) {
              throw new Error("Network response was not ok");
            }
            return res.json();
          })
          .then((data) => {
            setData(data);
            setisloading(false);
            seterror(null);
          })
          .catch(err=>{
            if(err.name==='AbortError'){
              console.log('fetch aborted');
            }
            else{
            setisloading(false);
            seterror(err.message);
            }
          });
        },1000);
     
        return ()=>abortcount;
      }, [url]);

      return {error,data,isloading,setData};
    }
      
      export default useFetch;
