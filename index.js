//simple app which listens on port 3000 and 
// returns a hello world message
const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

/**
 * Performs addition on two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 * 
 * Example: add(5, 3) returns 8
 */
function add(a, b) {
  // Input validation
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both inputs must be numbers');
  }
  return a + b;
}

/**
 * Performs subtraction on two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Difference of a and b
 * 
 * Example: subtract(10, 3) returns 7
 */
function subtract(a, b) {
  // Input validation
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both inputs must be numbers');
  }
  return a - b;
}

/**
 * Performs multiplication on two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Product of a and b
 * 
 * Example: multiply(4, 5) returns 20
 */
function multiply(a, b) {
  // Input validation
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both inputs must be numbers');
  }
  return a * b;
}

/**
 * Performs division on two numbers
 * @param {number} a - Dividend
 * @param {number} b - Divisor
 * @returns {number} Quotient of a divided by b
 * @throws {Error} If divisor is zero
 * 
 * Example: divide(20, 4) returns 5
 */
function divide(a, b) {
  // Input validation
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new Error('Both inputs must be numbers');
  }
  
  // Early return for error condition
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  
  return a / b;
}

app.get('/', (req, res) => {
  res.send('Hello Word!');
});

/**
 * Calculator endpoint for performing arithmetic operations
 * Accepts query parameters: a, b, and operation (add, subtract, multiply, divide)
 * 
 * Example: GET /calculate?a=10&b=5&operation=add returns { result: 15 }
 */
app.get('/calculate', (req, res) => {
  const { a, b, operation } = req.query;

  // Input validation
  if (a === undefined || b === undefined || operation === undefined) {
    return res.status(400).json({
      error: 'Missing parameters. Required: a, b, operation (add, subtract, multiply, divide)'
    });
  }

  // Convert string parameters to numbers
  const numA = parseFloat(a);
  const numB = parseFloat(b);

  // Validate number conversion
  if (isNaN(numA) || isNaN(numB)) {
    return res.status(400).json({
      error: 'Parameters a and b must be valid numbers'
    });
  }

  try {
    let result;

    // Perform calculation based on operation
    switch (operation.toLowerCase()) {
      case 'add':
        result = add(numA, numB);
        break;
      case 'subtract':
        result = subtract(numA, numB);
        break;
      case 'multiply':
        result = multiply(numA, numB);
        break;
      case 'divide':
        result = divide(numA, numB);
        break;
      default:
        // Early return for invalid operation
        return res.status(400).json({
          error: `Invalid operation: ${operation}. Allowed operations: add, subtract, multiply, divide`
        });
    }

    res.json({
      a: numA,
      b: numB,
      operation: operation.toLowerCase(),
      result: result
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * POST endpoint for calculator operations
 * Accepts JSON body with properties: a, b, operation
 * 
 * Example: POST /calculate with body { "a": 10, "b": 5, "operation": "add" }
 */
app.post('/calculate', (req, res) => {
  const { a, b, operation } = req.body;

  // Input validation
  if (a === undefined || b === undefined || operation === undefined) {
    return res.status(400).json({
      error: 'Missing parameters. Required: a, b, operation (add, subtract, multiply, divide)'
    });
  }

  // Validate that a and b are numbers
  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({
      error: 'Parameters a and b must be numbers'
    });
  }

  try {
    let result;

    // Perform calculation based on operation
    switch (operation.toLowerCase()) {
      case 'add':
        result = add(a, b);
        break;
      case 'subtract':
        result = subtract(a, b);
        break;
      case 'multiply':
        result = multiply(a, b);
        break;
      case 'divide':
        result = divide(a, b);
        break;
      default:
        // Early return for invalid operation
        return res.status(400).json({
          error: `Invalid operation: ${operation}. Allowed operations: add, subtract, multiply, divide`
        });
    }

    res.json({
      a: a,
      b: b,
      operation: operation.toLowerCase(),
      result: result
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
