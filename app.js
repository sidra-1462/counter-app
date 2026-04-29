let count = 0;
let counter = document.getElementById('counter');
let plus = document.getElementById('plus');
let minus = document.getElementById('minus');

plus.addEventListener('click',()=>{
    count ++ ;
    counter.innerHTML = count ;
})
minus.addEventListener('click',()=>{
    count -- ;
    counter.innerHTML = count ;
})

