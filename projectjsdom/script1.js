
let btn=document.querySelector('#add');
let isstatus =document.querySelector('h5');
let check =0

btn.addEventListener("click",function(){
    if(check == 0)
        {
        isstatus.innerHTML="friends";
        isstatus.style.color="green";
        btn.innerHTML="Remove friends";
       check= 1
    }

    else
        {
        isstatus.innerHTML="unfriend";
        isstatus.style.color="red";
        btn.innerHTML="Add friends";
        check = 0
    }
    
})
