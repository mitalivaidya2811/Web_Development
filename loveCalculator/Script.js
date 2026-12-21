let boyName=prompt("enter the boy name");
let girlName=prompt("enter the girl name");
let LovePercentage=Math.floor(Math.random()*101);
console.log("love calculator 🫰");
console.log("percentage:",LovePercentage+"%");
if(LovePercentage>=80){
    console.log("True love❤️");
}
else if(LovePercentage>=60){
    console.log("Made for each other💕");
}
else if(LovePercentage>=40){
    console.log("Best friend🥰");
}
else if(LovePercentage>=20){
    alert("Breakup Done👍")
    console.log("Breakup Done👍");
}
else{
    alert("Jinda hi mat raho😭")
    console.log("Jinda hi mat raho😭");
}