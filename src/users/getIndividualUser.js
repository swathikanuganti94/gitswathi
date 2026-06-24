import axios from 'axios';
import 'dotenv/config';

/**
 * Extract the user details based on the id passed as an input
 * @param {*} userId id of the user for which you are retriving the user details.
 * @returns user details json
 */
async function fetchUser(userId) {
    const baseUrl = process.env.API_BASE_URL ?? 'https://reqres.in';
    const apiKey = process.env.API_KEY ?? 'free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov';

    if (!apiKey) {
        console.error('Configuration Error: API_KEY is missing.');
        return;
    }

    const endpoint = `${baseUrl}/api/users/${userId}`;
    console.log(`Endpoint is: ${endpoint}`);

    const config = {
        headers: {
            'x-api-key': apiKey
        }
    };

    try {
        // 1. Destructure "headers" from the Axios response object
        const { data, status, statusText, headers } = await axios.get(endpoint, config);

        console.log(`Response Status: ${status} ${statusText}`);

        // 2. Log all headers
        console.log('Response Headers:', headers);

        // 3. Extract cookies specifically (returns an array or undefined)
        const cookies = headers['set-cookie'];
        console.log('Response Cookies:', cookies ?? 'No cookies returned');

        console.log('Users Data:', data);
    } catch (error) {
        const errorStatus = error.response?.status ?? 'Unknown Status';
        const errorStatusText = error.response?.statusText ?? 'Unknown Error';

        // Also capture headers from an error response if available (e.g., 400 bad request)
        const errorHeaders = error.response?.headers;

        console.error(`Fetch failed (${errorStatus} ${errorStatusText}):`, error.message);
        if (errorHeaders) console.error('Error Headers:', errorHeaders);
    }
}

fetchUser(3);
