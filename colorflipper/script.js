const btn=document.getElementById("btn")
const colortext=document.getElementById("color")
const wrap=document.getElementById("wrap")
const hex=[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F']
    //console.log(randHexValue());
    
btn.addEventListener('click',changeBg)
function changeBg(){
    let hexcolor='#'
    for(let i=1;i<=6;i++){
        hexcolor +=randHexValue()
    }
    // console.log(hexcolor);
    wrap.style.backgroundColor=hexcolor
    colortext.innerHTML=hexcolor
}

function randHexValue(){
 let randIndex=Math.floor(Math.random()*16)
 return hex[randIndex]
}

// //call back function
// function greedHeading(name){
//   const heading =document.querySelector('h1')
//   heading.innerHTML='hello'+name
// }
// back
// function greet(callback){
//     console.log(callback())
//     callback('ram')
// }
// greet(greetConsole)
// greet(greetHeading)