// ===== HOMEWORK ASSIGNMENT =====
// Grade Calculator for 5 Subjects

console.log("=== Homework: Grade Calculator ===");

// TODO: Step 1 - Declare an array with 5 subject marks
let score=[90,40,70,75,95];
// TODO: Step 2 - Loop through the array to compute the total
let total=0;
for( let i=0; i<5; i++){
    total += score[i];
}
// TODO: Step 3 - Calculate average from the total
let avr= total/5;
// TODO: Step 4 - Use if-else to print the overall grade
// Grade rules: A (90+), B (80–89), C (70–79), F (<70)
if (avr > 90){
    console.log("Grade : A")
}else if(avr >=80 && avr <=89){
    console.log("Grade: B")
}else if(avr >=70 && avr <=79 ){
    console.log("Grade : C")
}else if(avr <70){
    console.log("Grade : F")
}
