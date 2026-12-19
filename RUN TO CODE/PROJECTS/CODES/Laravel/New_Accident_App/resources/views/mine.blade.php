       
       @extends ('Layouts.layout')
       
       @section('content')
        <div>
        <img src="Image/r-letter-royal-logo-design-template-4e77d6701f81e90090d93e9a0868a0bd_screen.jpg" alt="logo">
           Passed data
        </div>
        <p> {{$name}} my registration number is {{$regno}}</p>
        <!-- to use blade php  -->
        <!-- If else condition -->
        @if($salary>=2000000)
        <p>That's cool</p>
        @elseif ($salary< 1000000)
        <p>not good</p>
        @else
        <p>atleast
        @endif


        <?php phpinfo(); ?>
        
        @unless($name =='Grace')
        <p>no salary for you</P>
        @endunless

        @php
             $AKA = 'Queen';
             echo $AKA; // Added semicolon and removed parentheses around $AKA
        @endphp

        <h3>Query parameters- Taking value from url</h3>
        <p>my name is {{ $my_name }}</p>
        <p>my age is {{ $my_age }}</p>

        <!-- @for($i =0 ; $i< 6; $i++)
        <p>{{$i}}</p>
        @endfor  -->

        <!-- @for($i = 0; $i< count($accident); $i++)
         <p>{{$accident[$i]['type']}}</p>
        @endfor  -->
         @foreach($accident as $accidents)
         <div>{{$accidents['type']}}</div>
        @endforeach  
      @endsection
