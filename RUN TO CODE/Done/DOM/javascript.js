
    let header=document.getElementById('for_id');
    header.style.backgroundColor='blue';
    header.style.color= 'white';
    // header.style.textAlign='center'

    let classes = document.getElementsByClassName('for_class');
for (let i = 0; i < classes.length; i++) {
    classes[i].style.backgroundColor = 'red';
    classes[i].style.color= 'white';
}

// Tags and classnames are html collection so we have to use for loop change all classes
//For QuerySelector we get one element
//For QuerySelectorAll we get all element but we can use extra method foreach method. nodetype it is NODELIST
//for JQuery we use $('css selecto') so it is similar


let QueryS=document.querySelector('#query');
QueryS.style.backgroundColor='cyan'; // nodetype is html element


let QueryAll=document.querySelectorAll(".query-all");
QueryAll.forEach(element=>{
    element.style.backgroundColor='wheat';
})
