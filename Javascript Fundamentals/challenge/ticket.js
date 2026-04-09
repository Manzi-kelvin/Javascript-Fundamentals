let age = 2;

if (age > 0 && age < 6) {
    console.log("Child ticket price: free");
} else if(age >= 6 && age < 12) {
    console.log("Youth ticket price: $5");
} else if(age >= 13 && age < 18) {
    console.log("Adult ticket price: $8");
} else if(age >= 19 && age < 55) {
    console.log("Senior ticket price: $12");
} else if(age >= 55) {
    console.log("Senior ticket price: $16");
} else {
    console.log("Invalid age");
}