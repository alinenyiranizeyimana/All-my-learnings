

import Navbar from './navbar';
import Home from './Home';
import User from './userstack';
import List from './list';
import Create from './create';

import { BrowserRouter as Router, Route,Switch } from 'react-router-dom/cjs/react-router-dom.min';
import Blogdetails from './BlogDetails';
import Forms from './forms';
import NotFound from './NotFound';


//this is an javascript xml based that allow us to write html as code in javascript
function App() {
  //we can put arrays, nubs and strings but not object and booleans 
  const users=['students'," " ,'lectures'," ",'department'];
  const link="www.youtube.com";

  return (
    <Router>
    <div className='App'>
      <Navbar/>
    <div className='content'>
      {/* <Home /> */}
      {/* <User/> */}
      <p>--------------------------------------------</p>
      
      <Switch>
      <Route exact path="/">  {/* from where to switch on */}
       <List/>
       </Route>
       <Route path="/create">  {/* from where to switch on */}
       <Create/>
       </Route>
       <Route path="/Blogs/:id"> 
       <Blogdetails/>
       </Route>
       <Route path="/forms/"> 
       <Forms/>
       </Route>
       <Route path="*"> 
       <NotFound/>
       </Route>


      </Switch>
    
    </div>
    </div>
    </Router>
  );
}















//   return (
//     <div className='App'>
//       <Navbar/>
//     <div className='content'> 
//       <home></home>
//     <h1>App component</h1>
//     <p>users:{users}</p>
//     <a href={link}  target='_blank'>link to youtube channel</a>
//     </div>
//     </div>
//   );
// }

export default App;
