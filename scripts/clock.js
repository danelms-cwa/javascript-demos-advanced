function updateClock() 
{
    let now = new Date();
    let time = now.toLocaleTimeString();
    document.getElementById("clock").textContent = time;
}

//set the updateClock function to be called every 1000ms (1 second)
setInterval(updateClock, 1000);



