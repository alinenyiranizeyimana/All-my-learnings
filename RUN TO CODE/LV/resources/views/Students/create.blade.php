       
      @extends('layouts.app')
      
       
       @section('content')
        <div class='create wapper'>
         <h2> Add a student</h2>
         <form action="/student" method='POST'>
            @csrf  <!--   cross site forgery -->
          <label for="name">Your name:</label>
          <input type="text" name="name" id="name" >
          <label for="regno">Choose regno</label>
          <select name="regno" id="regno">
           <option value="223000230">223000230</option>
           <option value="223000230">223000131</option>
           <option value="223000230">223000475</option>
           <option value="223000230">223000920</option>
           </select>
           <label for="grade">Enter grade:</label>
           <input type="text" name="grade" id="grade">

           <fieldset>
            <label>Address</label>
            <input type="checkbox" name="address[]" value="GAHANGA">GAHANGA<br/>
            <input type="checkbox" name="address[]" value="NYARUGENGE">NYARUGENGE<br/>
            <input type="checkbox" name="address[]" value="KICUKIRO">KICUKIRO<br/>
            <input type="checkbox" name="address[]" value="NYAKABANDA">NYAKABANDA<br/>
          </fieldset>
           <input type="submit" value="Add">
           </form>
       </div>
       @endsection
