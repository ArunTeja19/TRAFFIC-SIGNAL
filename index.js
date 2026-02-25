function onSignal(seconds = 30){
    const greenSignal = document.getElementById("green");
    const orangeSignal = document.getElementById("orange");
    const redSignal = document.getElementById("red");
    const timerCountDown = document.getElementById("timer");

    timerCountDown.innerText = seconds;

    if(seconds>5){
        greenSignal.style.backgroundColor = "white";
        orangeSignal.style.backgroundColor = "White";
        redSignal.style.backgroundColor = "red";
        timerCountDown.style.color = "red";
        setTimeout(()=>{onSignal(seconds-1)},1000)
    }
    else if(seconds>=0){
        greenSignal.style.backgroundColor = "White";
        timerCountDown.style.color = "orange";
        orangeSignal.style.backgroundColor = "orange";
        redSignal.style.backgroundColor = "white";
        setTimeout(()=>{onSignal(seconds-1)},1000)
    }
    else{
        startGreen(60)
    }
}
function startGreen(seconds){
    document.getElementById("timer").innerText = seconds;
    if(seconds>0){
        document.getElementById("green").style.backgroundColor = "green";
        document.getElementById("orange").style.backgroundColor = "White";
        document.getElementById("red").style.backgroundColor = "white"; 
        document.getElementById("timer").style.color = "green";
        setTimeout(()=>{startGreen(seconds-1)},1000)  
    }
    else
    onSignal(30)
}
onSignal()