const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Your personal details - UPDATE THESE
const USER_INFO = {
    full_name: "Jaiaditya Mathur", // Replace with your actual name in lowercase
    birth_date: "05102003", // Replace with your birth date
    email: "jaiaditya.mathur2022@vitstudent.ac.in", // Replace with your email
    roll_number: "22BCE2004" // Replace with your roll number
};

// Helper function to categorize data
function processData(dataArray) {
    const result = {
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: []
    };
    
    let sum = 0;
    let alphabetString = "";
    
    dataArray.forEach(item => {
        const str = String(item);
        
        // Check if it's a number
        if (!isNaN(str) && str.trim() !== '') {
            const num = parseInt(str);
            sum += num;
            
            if (num % 2 === 0) {
                result.even_numbers.push(str);
            } else {
                result.odd_numbers.push(str);
            }
        }
        // Check if it's alphabetic
        else if (/^[a-zA-Z]+$/.test(str)) {
            result.alphabets.push(str.toUpperCase());
            alphabetString += str;
        }
        // Everything else is special character
        else {
            result.special_characters.push(str);
        }
    });
    
    // Create concatenated string in reverse order with alternating caps
    const concatString = createAlternatingCapsReverse(alphabetString);
    
    return {
        ...result,
        sum: sum.toString(),
        concat_string: concatString
    };
}

// Helper function for alternating caps in reverse order
function createAlternatingCapsReverse(str) {
    if (!str) return "";
    
    const reversed = str.split('').reverse().join('');
    let result = "";
    
    for (let i = 0; i < reversed.length; i++) {
        if (i % 2 === 0) {
            result += reversed[i].toLowerCase();
        } else {
            result += reversed[i].toUpperCase();
        }
    }
    
    return result;
}

// Main POST route
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                message: "Invalid input: 'data' must be an array"
            });
        }
        
        // Process the data
        const processedData = processData(data);
        
        // Create user_id
        const user_id = `${USER_INFO.full_name}_${USER_INFO.birth_date}`;
        
        // Send response
        res.status(200).json({
            is_success: true,
            user_id: user_id,
            email: USER_INFO.email,
            roll_number: USER_INFO.roll_number,
            odd_numbers: processedData.odd_numbers,
            even_numbers: processedData.even_numbers,
            alphabets: processedData.alphabets,
            special_characters: processedData.special_characters,
            sum: processedData.sum,
            concat_string: processedData.concat_string
        });
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            message: "Internal server error"
        });
    }
});

// Health check route
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
