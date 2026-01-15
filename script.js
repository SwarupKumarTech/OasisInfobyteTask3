// Temperature Conversion Functions
const temperatureConverter = {
    // Celsius to Fahrenheit
    celsiusToFahrenheit: function(celsius) {
        return (celsius * 9/5) + 32;
    },
    
    // Fahrenheit to Celsius
    fahrenheitToCelsius: function(fahrenheit) {
        return (fahrenheit - 32) * 5/9;
    },
    
    // Celsius to Kelvin
    celsiusToKelvin: function(celsius) {
        return celsius + 273.15;
    },
    
    // Kelvin to Celsius
    kelvinToCelsius: function(kelvin) {
        return kelvin - 273.15;
    },
    
    // Fahrenheit to Kelvin
    fahrenheitToKelvin: function(fahrenheit) {
        const celsius = this.fahrenheitToCelsius(fahrenheit);
        return this.celsiusToKelvin(celsius);
    },
    
    // Kelvin to Fahrenheit
    kelvinToFahrenheit: function(kelvin) {
        const celsius = this.kelvinToCelsius(kelvin);
        return this.celsiusToFahrenheit(celsius);
    },
    
    // Get formula text for display
    getFormula: function(fromUnit, toUnit) {
        const formulas = {
            'celsius-fahrenheit': '°F = (°C × 9/5) + 32',
            'fahrenheit-celsius': '°C = (°F - 32) × 5/9',
            'celsius-kelvin': 'K = °C + 273.15',
            'kelvin-celsius': '°C = K - 273.15',
            'fahrenheit-kelvin': 'K = (°F - 32) × 5/9 + 273.15',
            'kelvin-fahrenheit': '°F = (K - 273.15) × 9/5 + 32'
        };
        return formulas[`${fromUnit}-${toUnit}`] || '';
    },
    
    // Get full unit name
    getUnitName: function(unit) {
        const names = {
            'celsius': 'Celsius',
            'fahrenheit': 'Fahrenheit',
            'kelvin': 'Kelvin'
        };
        return names[unit] || unit;
    },
    
    // Get unit symbol
    getUnitSymbol: function(unit) {
        const symbols = {
            'celsius': '°C',
            'fahrenheit': '°F',
            'kelvin': 'K'
        };
        return symbols[unit] || unit;
    }
};

// DOM Elements
const tempInput = document.getElementById('temp-input');
const unitButtons = document.querySelectorAll('.unit-btn');
const swapBtn = document.getElementById('swap-btn');
const convertBtn = document.getElementById('convert-btn');
const originalValue = document.getElementById('original-value');
const originalUnit = document.getElementById('original-unit');
const convertedValue = document.getElementById('converted-value');
const convertedUnit = document.getElementById('converted-unit');
const formulaText = document.getElementById('formula-text');
const quickButtons = document.querySelectorAll('.quick-btn');

// State
let fromUnit = 'celsius';
let toUnit = 'fahrenheit';

// Initialize
function init() {
    // Set active unit buttons
    setActiveUnitButtons();
    
    // Convert initial value
    convertTemperature();
    
    // Update formula
    updateFormula();
}

// Set active unit buttons
function setActiveUnitButtons() {
    unitButtons.forEach(button => {
        button.classList.remove('active');
        if (button.dataset.unit === fromUnit && button.closest('.from-unit')) {
            button.classList.add('active');
        }
        if (button.dataset.unit === toUnit && button.closest('.to-unit')) {
            button.classList.add('active');
        }
    });
}

// Convert temperature
function convertTemperature() {
    const inputValue = parseFloat(tempInput.value) || 0;
    let result;
    
    // Convert based on units
    if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
        result = temperatureConverter.celsiusToFahrenheit(inputValue);
    } else if (fromUnit === 'celsius' && toUnit === 'kelvin') {
        result = temperatureConverter.celsiusToKelvin(inputValue);
    } else if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
        result = temperatureConverter.fahrenheitToCelsius(inputValue);
    } else if (fromUnit === 'fahrenheit' && toUnit === 'kelvin') {
        result = temperatureConverter.fahrenheitToKelvin(inputValue);
    } else if (fromUnit === 'kelvin' && toUnit === 'celsius') {
        result = temperatureConverter.kelvinToCelsius(inputValue);
    } else if (fromUnit === 'kelvin' && toUnit === 'fahrenheit') {
        result = temperatureConverter.kelvinToFahrenheit(inputValue);
    } else {
        // Same unit conversion
        result = inputValue;
    }
    
    // Round to 2 decimal places
    result = Math.round(result * 100) / 100;
    
    // Update display
    updateDisplay(inputValue, result);
}

// Update display
function updateDisplay(inputValue, result) {
    const inputSymbol = temperatureConverter.getUnitSymbol(fromUnit);
    const resultSymbol = temperatureConverter.getUnitSymbol(toUnit);
    
    originalValue.textContent = `${inputValue}${inputSymbol}`;
    originalUnit.textContent = temperatureConverter.getUnitName(fromUnit);
    
    convertedValue.textContent = `${result}${resultSymbol}`;
    convertedUnit.textContent = temperatureConverter.getUnitName(toUnit);
}

// Update formula
function updateFormula() {
    formulaText.textContent = temperatureConverter.getFormula(fromUnit, toUnit);
}

// Event Listeners
// Unit button click
unitButtons.forEach(button => {
    button.addEventListener('click', function() {
        const unit = this.dataset.unit;
        
        // Check if it's a "from" or "to" button
        if (this.closest('.from-unit')) {
            fromUnit = unit;
        } else if (this.closest('.to-unit')) {
            toUnit = unit;
        }
        
        // Update active buttons
        setActiveUnitButtons();
        
        // Convert and update
        convertTemperature();
        updateFormula();
    });
});

// Swap button click
swapBtn.addEventListener('click', function() {
    // Swap units
    [fromUnit, toUnit] = [toUnit, fromUnit];
    
    // Update active buttons
    setActiveUnitButtons();
    
    // Convert and update
    convertTemperature();
    updateFormula();
    
    // Add animation effect
    this.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        this.style.transform = 'rotate(0deg)';
    }, 300);
});

// Convert button click
convertBtn.addEventListener('click', convertTemperature);

// Input change
tempInput.addEventListener('input', convertTemperature);

// Quick conversion buttons
quickButtons.forEach(button => {
    button.addEventListener('click', function() {
        const from = this.dataset.from;
        const to = this.dataset.to;
        const value = parseFloat(this.dataset.value);
        
        // Set values
        fromUnit = from;
        toUnit = to;
        tempInput.value = value;
        
        // Update active buttons
        setActiveUnitButtons();
        
        // Convert and update
        convertTemperature();
        updateFormula();
        
        // Add visual feedback
        this.style.backgroundColor = '#e3f2fd';
        setTimeout(() => {
            this.style.backgroundColor = '';
        }, 300);
    });
});

// Initialize the converter
init();