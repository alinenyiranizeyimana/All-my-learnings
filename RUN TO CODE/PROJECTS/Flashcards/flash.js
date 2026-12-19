const question=document.querySelector('#question');
const answer=document.querySelector('#answer');
const checkanswer = document.querySelector('.check_answer');
const nextquestion=document.querySelector('.next');

Sample={
 'Ikinyabiziga cyose cyangwa ibinyabiziga bigenda bigomba kugira':'Umuyobozi  ',
'Ijambo “akayira” bivuga inzira nyabagendwa ifunganye yagenewe gusa':' Abanyamaguru nibinyabiziga bigendera ku biziga bibiri',
'Ahatari mu nsisiro umuvuduko ntarengwa mu isaha wa velomoteri ni:':'Km50  ',

}
const data=Object.entries(Sample);//converting object into an array

function getquestion(){
randomquestion=data[Math.floor(Math.random()*data.length)];
   question.innerHTML=`${randomquestion[0]}`;//to get question
   question.style.padding='10px';
}
checkanswer.addEventListener('click',function(){
    answer.style.padding='50px'
    answer.innerHTML=`${randomquestion[1]}`;
});
nextquestion.addEventListener('click',function(){
    answer.innerHTML='ANSWER';
   getquestion();
});
