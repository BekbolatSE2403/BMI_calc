const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/calculate', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const heightCm = parseFloat(req.body.height);
    
    // Convert cm to meters
    const heightM = heightCm / 100;
    
    if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
        return res.send(`
            <!DOCTYPE html>
            <html>
            <head>
                <link rel="stylesheet" href="style.css">
            </head>
            <body>
                <div class="container">
                    <h3 style="color: #dc3545;">Error</h3>
                    <p>Please enter valid positive numbers for weight and height.</p>
                    <a href="/" class="btn">Back to Calculator</a>
                </div>
            </body>
            </html>
        `);
    }
    
    const bmi = (weight / (heightM * heightM)).toFixed(1);
    

    let category = '';
    let colorClass = '';
    
    if (bmi < 18.5) {
        category = 'Underweight';
        colorClass = 'blue';
    } else if (bmi < 25) {
        category = 'Normal';
        colorClass = 'green';
    } else if (bmi < 30) {
        category = 'Overweight';
        colorClass = 'orange';
    } else {
        category = 'Obese';
        colorClass = 'red';
    }
    
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <link rel="stylesheet" href="style.css">
        </head>
        <body>
            <div class="container">
                <h2>Your BMI: ${bmi}</h2>
                <p style="color: ${colorClass === 'green' ? 'green' : 'red'}">
                    ${category}
                </p>
                <a href="/" class="btn">Try Again</a>
            </div>
        </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});