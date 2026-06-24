import axios from 'axios';
import 'dotenv/config';

/**
 * Create a new user with the provided details.
 * @param {*} userData Object containing details like name and job.
 * @returns created user details json
 */
async function createUser(userData) {
    const baseUrl = process.env.API_BASE_URL ?? 'https://reqres.in';
    const apiKey = process.env.API_KEY ?? 'free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov';

    if (!apiKey) {
        console.error('Configuration Error: API_KEY is missing.');
        return;
    }

    const endpoint = `${baseUrl}/api/users`;
    console.log(`Endpoint is: ${endpoint}`);

    const config = {
        headers: {
            'x-api-key': apiKey,
            'Content-Type': 'application/json' // Explicitly set content type for POST payload
        }
    };

    try {

        // Pass userData as the second argument, and config as the third argument
        const { data, status, statusText, headers } = await axios.post(endpoint, userData, config);

        console.log(`Response Status: ${status} ${statusText}`);

        // Log all headers
        console.log('Response Headers:', headers);

        // Extract cookies specifically (returns an array or undefined)
        const cookies = headers['set-cookie'];
        console.log('Response Cookies:', cookies ?? 'No cookies returned');

        console.log('Created User Data:', data);
    } catch (error) {
        const errorStatus = error.response?.status ?? 'Unknown Status';
        const errorStatusText = error.response?.statusText ?? 'Unknown Error';

        // Also capture headers from an error response if available
        const errorHeaders = error.response?.headers;
        console.error(`Post failed (${errorStatus} ${errorStatusText}):`, error.message);

        if (errorHeaders) console.error('Error Headers:', errorHeaders);
    }
}

// Example usage: Payload required by reqres.in for creating a user
const newUser = {
    name: "morpheus",
    job: "leader"
};

createUser(newUser);
