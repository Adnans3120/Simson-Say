let btn=document.querySelector('button');
btn.addEventListener('click',function(){
    let inp=document.querySelector('input');
    let task=document.createElement('li');
    task.innerText=inp.value;
    let ul=document.querySelector('ul');
    ul.appendChild(task);
    let btn2=document.createElement('button');
    btn2.innerText="Delete";
    task.appendChild(btn2);
    btn2.addEventListener('click',function(){
        task.remove();
    });
    // alert("Your task is added");
    inp.value="";
});
document.querySelectorAll('.task button').forEach(btn => {
    btn.addEventListener('click', function() {
        btn.parentElement.remove();
    });
});
