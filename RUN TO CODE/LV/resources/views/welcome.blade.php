<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title>Student System</title>
        <link href="{{ asset('CSS/welcome.css') }}" rel="stylesheet" />
    </head>
    <body class="antialiased">
    <img src="Image/r-letter-royal-logo-design-template-4e77d6701f81e90090d93e9a0868a0bd_screen.jpg" alt="logo">
    <a href="{{route('student.create')}}">Add student marks</a>
    </body>
</html>
