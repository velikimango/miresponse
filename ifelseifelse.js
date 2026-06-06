var age = parseInt(prompt("you age"))
var iq = parseInt(prompt("you iq"))
if(age >= 67 && iq >= 120 ){
    console.log("вы мудрый")
}
else if(age <= 67 && iq <= 120 ){
    console.log("вы умни")
}
else if(age >= 67 && iq <= 120 ){
    console.log("вы старик")
}
else if(age <= 67 && iq >= 120 ){
    console.log("вы 67 чел")

}
var counter =0;
while (counter <= 100) {
    if (counter % 2 === 0) {
        console.log(counter);
    }
    counter++;
}