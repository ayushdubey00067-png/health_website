function calculateBMI() {
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value / 100; // convert cm to meters
  const result = document.getElementById("result");

  if (weight > 0 && height > 0) {
    const bmi = (weight / (height * height)).toFixed(2);
    let category = "";

    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 24.9) category = "Normal weight";
    else if (bmi < 29.9) category = "Overweight";
    else category = "Obese";

    result.textContent = `Your BMI is ${bmi} (${category})`;
  } else {
    result.textContent = "Please enter valid values.";
  }
}

function checkSymptoms() {
    let advice = [];
    if(document.getElementById('fever').checked && document.getElementById('cough').checked) {
        advice.push('Possible cold or flu. Rest and hydrate.');
    }
    if(document.getElementById('headache').checked) {
        advice.push('Drink water and rest your eyes.');
    }
    if(advice.length === 0) advice.push('No significant symptoms detected.');
    document.getElementById('advice').innerText = advice.join(' ');
}
