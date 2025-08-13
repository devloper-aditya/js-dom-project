
let addfriend=document.querySelector('#add');
let isstatus =document.querySelector('h5');
let check =0

addfriend.addEventListener("click",function(){
    if(check == 0)
        {
        isstatus.innerHTML="friends";
        isstatus.style.color="green";
       check= 1
    }

    else
        {
        isstatus.innerHTML="unfriend";
        isstatus.style.color="red";
        check = 0
    }
    
})
