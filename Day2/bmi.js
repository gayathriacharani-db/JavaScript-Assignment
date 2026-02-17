let height = 1.72;   
let weight = 70;     

let bmi = weight / (height * height);

let status;

if (bmi < 18.5) {
    status = "Underweight";
} 
else if (bmi >= 18.5 && bmi <= 24.9) {
    status = "Healthy weight";
} 
else if (bmi >= 25 && bmi <= 29.9) {
    status = "Overweight";
} 
else {
    status = "Obesity";
}

console.log("Height:", height, "m");
console.log("Weight:", weight, "kg");
console.log("BMI:", bmi.toFixed(2));
console.log("Weight Status:", status);
