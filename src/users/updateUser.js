import axios from 'axios';
import 'dotenv/config';

/**
 * Update an existing user's details based on their ID.
 * @param {string|number} userId Id of the user to be updated.
 * @param {Object} userData Object containing updated details like name and job.
 * @returns updated user details json
 */
async function updateUser(userId, userData) {
    const baseUrl = process.env.API_BASE_URL ?? 'https://reqres.in';
    const apiKey = process.env.API_KEY ?? 'free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov';

    if (!apiKey) {
        console.error('Configuration Error: API_KEY is missing.');
        return;
    }

    // Target the specific user resource using their ID
    const endpoint = `${baseUrl}/api/users/${userId}`;
    console.log(`Endpoint is: ${endpoint}`);

    const config = {
        headers: {
            'x-api-key': apiKey,
            'Content-Type': 'application/json' // Explicitly set content type for the update payload
        }
    };

    try {
        // 1. Destructure "headers" from the Axios response object
        // Pass userData as the second argument, and config as the third argument
        const { data, status, statusText, headers } = await axios.put(endpoint, userData, config);

        console.log(`Response Status: ${status} ${statusText}`);

        // 2. Log all headers
        console.log('Response Headers:', headers);

        // 3. Extract cookies specifically (returns an array or undefined)
        const cookies = headers['set-cookie'];
        console.log('Response Cookies:', cookies ?? 'No cookies returned');

        console.log('Updated User Data:', data);
    } catch (error) {
        const errorStatus = error.response?.status ?? 'Unknown Status';
        const errorStatusText = error.response?.statusText ?? 'Unknown Error';

        // Also capture headers from an error response if available
        const errorHeaders = error.response?.headers;
        console.error(`Update failed (${errorStatus} ${errorStatusText}):`, error.message);

        if (errorHeaders) console.error('Error Headers:', errorHeaders);
    }
}

// Example usage: Update user with ID 3
const updatedDetails = {
    name: "morpheus",
    job: "zion resident" // Changing job from 'leader' to 'zion resident'
};

updateUser(3, updatedDetails);
