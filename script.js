document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const resultSection = document.getElementById('result-section');
    const bmiValueEl = document.getElementById('bmi-value');
    const bmiCategoryEl = document.getElementById('bmi-category');
    const bmiMessageEl = document.getElementById('bmi-message');
    const statusIndicator = document.getElementById('status-indicator');

    const calculateBMI = () => {
        const height = parseFloat(heightInput.value);
        const weight = parseFloat(weightInput.value);

        if (!height || !weight || height <= 0 || weight <= 0) {
            alert('Please enter valid height and weight values.');
            return;
        }

        // BMI = weight(kg) / (height(m)^2)
        const heightInMeters = height / 100;
        const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

        displayResult(bmi);
    };

    const displayResult = (bmi) => {
        bmiValueEl.textContent = bmi;
        resultSection.classList.remove('hidden');

        let category = '';
        let message = '';
        let colorClass = '';
        let percent = 0;

        if (bmi < 18.5) {
            category = 'Underweight';
            message = 'You are in the underweight range. It is recommended to consult with a healthcare professional to discuss healthy nutrition and weight gain.';
            colorClass = 'underweight';
            percent = (bmi / 18.5) * 20; // First 20% of bar
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            category = 'Normal Weight';
            message = 'Great job! You have a healthy body weight for your height. Maintaining a balanced diet and regular exercise will help you stay in this range.';
            colorClass = 'normal';
            percent = 20 + ((bmi - 18.5) / 6.4) * 30; // 20% - 50%
        } else if (bmi >= 25 && bmi <= 29.9) {
            category = 'Overweight';
            message = 'You are slightly above the healthy range. Consider incorporating more physical activity and reviewing your dietary habits.';
            colorClass = 'overweight';
            percent = 50 + ((bmi - 25) / 4.9) * 25; // 50% - 75%
        } else {
            category = 'Obese';
            message = 'Your BMI indicates obesity. This can increase the risk of certain health conditions. We suggest consulting a doctor for personalized health advice.';
            colorClass = 'obese';
            percent = 75 + Math.min(((bmi - 30) / 10) * 25, 25); // 75% - 100%
        }

        bmiCategoryEl.textContent = category;
        bmiMessageEl.textContent = message;
        
        // Remove existing color classes
        statusIndicator.className = '';
        statusIndicator.classList.add(colorClass);
        
        // Set width for status bar animation
        setTimeout(() => {
            statusIndicator.style.width = `${Math.min(percent, 100)}%`;
        }, 100);

        // Scroll to results on mobile
        if (window.innerWidth < 768) {
            resultSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const resetCalculator = () => {
        heightInput.value = '';
        weightInput.value = '';
        resultSection.classList.add('hidden');
        statusIndicator.style.width = '0%';
    };

    calculateBtn.addEventListener('click', calculateBMI);
    resetBtn.addEventListener('click', resetCalculator);

    // Allow calculation by pressing Enter
    [heightInput, weightInput].forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                calculateBMI();
            }
        });
    });
});
