       
       @extends('layouts.app')
      
       
       @section('content')
        <div class="wrapper">
            <h1>Marks for {{$studentId->name}}</h1>
            <p class="regno">{{$studentId->regno}}</p>
            <p class="grade">{{$studentId->grade}}</p>
            <p class="address">Addresses:</p>
            <ul>
                @foreach($studentId->address as $address)
                <li>* {{$address}}</li>
                @endforeach
            </ul>
       </div>
       <div class="delete">
       <fieldset>
        <form method="post" action="{{route('student.destroy',$studentId->id)}}">
            @csrf
            @method('DELETE')
            <button>DELETE</button>
            </form>
       </fieldset>
       <a href='/student' class='back'>Back to All Students</a>
      </div>
       @endsection
