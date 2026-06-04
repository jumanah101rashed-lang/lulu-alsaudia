var today= new Date();
var hournow= today.getHours();
var greeting;
if(hournow < 12){
    greeting="صباح الخير";
}
else if(hournow > 18){
    greeting="مساء الخير";
}
else{
    greeting="مرحبا";
}
document.write(greeting);