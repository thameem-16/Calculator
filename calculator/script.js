const clearBtn=document.getElementById('clear')
const display=document.getElementById('display')
const deleteBtn=document.getElementById('delete')
const equalBtn=document.querySelector('.equal')

clearBtn.addEventListener('click', () =>{
    display.value=''
})

deleteBtn.addEventListener('click', () =>{
    display.value=display.value.toString().slice(0,-1)
})

equalBtn.addEventListener('click', () =>{
    display.value=eval(display.value)
})