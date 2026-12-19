<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Student;

class studentController extends Controller
{
// to apply protection of routes to all we can use 
// public function _constuct(){
//     $this->middleware('auth');
// }

    public function index(){
        $students=Student::all();
        return view('Students.index',[
            "students"=>$students,
            ]);
    }
    public function show($id){

     $studentId=Student::findOrFail($id);

        return view('Students.show',['studentId'=>$studentId]);
    }
    public function create(){
        return view('Students.create');
    }
    public function store(){
     
        $student=new Student();
        $student->name=request('name');
        $student->regno=request('regno');
        $student->grade=request('grade');
        $student->address=request('address');
        $student->save();

        // return request('address');
        
        return redirect('/student')->with('message', 'Student added successfully');
    }
    public function  destroy($id){
        $student=Student::findOrFail($id);
        $student->delete();
        return redirect('/student')->with('message', 'Student removed successfully');
    }
}
