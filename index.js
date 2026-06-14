let input=document.getElementById('input');
let buttons=document.querySelectorAll(".button");
let s="";
let arr=Array.from(buttons);
arr.forEach(button =>{
        button.addEventListener("click",function(btn){
            if(btn.target.innerHTML=='=')
            {
                s=eval(s).toString();
                input.value=s;
            }
        else
            if(btn.target.innerHTML=='AC')
            {
                s="";
                input.value=s;
        }
        else if(btn.target.innerHTML.trim() === 'DEL')
        {
            s=s.substring(0,s.length-1);
            input.value=s;
        }
        else{
            s+=btn.target.innerHTML;
         input.value=s;
        }
})       
})