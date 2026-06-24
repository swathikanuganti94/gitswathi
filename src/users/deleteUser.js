import axios from 'axios';
import 'dotenv/config';

/**
 * Deletes a user by their ID using the Axios DELETE method.
 * Extracts and returns response payload, headers, and cookies.
 * @param {string|number} userId - The ID of the user to delete.
 */
async function deleteUser(userId) {
    // Retrieve environment variables with ES2020 Nullish Coalescing for fallbacks
    const baseUrl = process.env.API_BASE_URL ?? 'https://reqres.in';
    const apiKey = process.env.API_KEY ?? 'free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov';

    if (!apiKey) {
        console.error('Configuration Error: API_KEY is missing.');
        return;
    }

    // Construct URL and configuration safely without hardcoding
    const endpoint = `${baseUrl}/api/users/${userId}`;
    console.log(`Endpoint is: ${endpoint}`);

    const config = {
        headers: {
            'x-api-key': apiKey,
            'Content-Type': 'application/json'
        }
    };

    try {
        // Destructure status, statusText, data, and headers from the Axios response
        const { data, status, statusText, headers } = await axios.delete(endpoint, config);

        // Extract cookies if present (Note: 'set-cookie' is an array of strings in Node.js)
        const responseCookies = headers['set-cookie'] ?? [];

        console.log(`Response Status: ${status} ${statusText}`);
        console.log('Delete Response Data:', data);
        console.log('Response Headers:', headers);
        console.log('Response Cookies:', responseCookies);

        return {
            success: true,
            statusCode: status,
            statusText,
            data,
            headers,
            cookies: responseCookies
        };
    } catch (error) {
        // Safe extraction from Axios error response if available
        const errorStatus = error.response?.status ?? 'Unknown Status';
        const errorStatusText = error.response?.statusText ?? 'Unknown Error';
        const errorData = error.response?.data ?? error.message;
        const errorHeaders = error.response?.headers ?? {};
        const errorCookies = errorHeaders['set-cookie'] ?? [];

        console.error(`Delete failed (${errorStatus} ${errorStatusText}):`, error.message);

        return {
            success: false,
            statusCode: errorStatus,
            statusText: errorStatusText,
            data: errorData,
            headers: errorHeaders,
            cookies: errorCookies
        };
    }
}

// Example Execution
deleteUser(5).then(result => {
    console.log('\n--- Final Execution Result ---');
    console.log(JSON.stringify(result, null, 2));
});
