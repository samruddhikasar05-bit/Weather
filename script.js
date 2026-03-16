function updateTime(){
    const timeElement =
    document.querySelector(".time");
    const now = new Data();
    timeElement.innertext = 
    now.getHours() + "" +
    now.getMinutes().toString().padStart(2,0);

}
setInterval(updateTime, 1000);
updateTime();