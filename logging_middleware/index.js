const axios = require('axios');

/**
 * Logging Middleware for Affordmed Evaluation
 * @param {string} stack - Error stack trace or context
 * @param {string} level - Log level (info, warn, error, debug)
 * @param {string} pkg - Package name or component
 * @param {string} message - Descriptive message
 * @param {string} token - Bearer token for authentication
 */
async function Log(stack, level, pkg, message, token) {
    const endpoint = 'http://20.207.122.201/evaluation-service/logs';
    
    const logData = {
        stack,
        level,
        package: pkg,
        message
    };

    try {
        await axios.post(endpoint, logData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        // console.log('Log sent successfully');
    } catch (error) {
        console.error('Failed to send log:', error.response ? error.response.data : error.message);
    }
}

module.exports = { Log };
