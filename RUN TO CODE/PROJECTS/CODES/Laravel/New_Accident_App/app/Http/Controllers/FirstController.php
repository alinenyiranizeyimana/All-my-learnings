<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FirstController extends Controller
{
    public function index(){
        $accidentoccured=[
            ['type'=>'car accident',"injuries"=>'0'],
            ['type'=>'Trunk rolleover accident',"injuries"=>'2'],
            ['type'=>'Moto accident',"injuries"=>'2'],
           ];
            return view('mine',['name'=>'Aline',"regno"=>'221000507','salary'=>2000000,'my_name'=>request('getname'),'my_age'=>request('age')],['accident'=>$accidentoccured]
          );
            // return ['name'=>'Aline',"regno"=>'221000507']; it will return json
    }

    public function show($id){
        return view('details',['id'=>$id]);
    }
} 
