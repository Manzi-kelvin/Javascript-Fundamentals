let color = 'RED';
// converting color into lowercase to ensure case-insensitive comparison
color = color.toLowerCase();

if (color === 'red') {
    console.log("Stop");
} else if (color === 'yellow'){
    console.log('Wait')
} else if (color === 'green') {
    console.log('Go')
} else {
    console.log('Invalid traffic light color');
}