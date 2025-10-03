let text = document.getElementById('text')
let start = document.getElementById('start')
let pause = document.getElementById('pause')
let reset = document.getElementById('reset')

let son = 0

start.addEventListener('click', ()=>{
    let setInt = setInterval(()=>{
        son++
        text.textContent = son
    }, 1000)

    pause.addEventListener('click', ()=>{
        clearInterval(setInt)
    })

    reset.addEventListener('click', ()=>{
       son = 0
       text.textContent = 0
      
    })
})



// //Function Declaration
// sevinch()

// function sevinch(){
//     console.log('Hello');
// }

// //Function Expretion
// const dildora = function(){
//     console.log('Hello  Dildora');
// }
// dildora()

// //Arrow function
// const mehribon = ()=>{
//     console.log('Hello Mehribon');
// }
// mehribon()

// let son = 25
// let count = +prompt() 

// function sevinch(int){
//     let natija = son + int
//     console.log(natija);
// }
// sevinch(count)