@extends('layouts.app')


@section('content')
<div class='wrapper student-index'>
    
       

    @if($students->isEmpty())
        <p>No students found</p>
    @else
        @foreach($students as $student)
            <div class='student-item'>
                {{ $student->name }} - {{ $student->regno }} - {{ $student->grade }}
            </div>
        @endforeach
    @endif
    <div class='msg'> {{session('message')}}</div>

    </div>
@endsection
