// let dateTime= new Date()
let ampm=document.getElementById('ampm')
function displayTime(){
    let dateTime= new Date()
    let hour=dateTime.getHours()
    let minute=zero(dateTime.getMinutes())
    let second=zero(dateTime.getSeconds())
    if(hour>12){
        ampm.innerHTML='AM'
    }
    else{
        ampm.innerHTML='PM'
    }
    document.getElementById('hours').innerHTML=zero(hour)
    document.getElementById('mins').innerHTML=minute
    document.getElementById('seconds').innerHTML=second
}
function zero(num){
return num<10?"0"+num:num
}
setInterval(displayTime,1000)


