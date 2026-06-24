import axios from 'axios';
import 'dotenv/config';

/**
 * Fetch a specific user or item from a specific page dynamically.
 * @param {string} resourceName The dynamic API resource path (e.g., 'users').
 * @param {number|string} userId The specific identifier of the user.
 * @param {number} pageNumber The dynamic page number where this user is listed.
 * @returns resource json data
 */
async function fetchSpecificUserFromPage(resourceName, userId, pageNumber) {
    const baseUrl = process.env.API_BASE_URL ?? 'https://reqres.in';
    const apiKey = process.env.API_KEY ?? 'free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov';

    if (!apiKey) {
        console.error('Configuration Error: API_KEY is missing.');
        return;
    }

    // 1. Path Parameter: Combines resource name and user ID (e.g., /api/users/3)
    const endpoint = `${baseUrl}/api/${resourceName}/${userId}`;
    console.log(`Endpoint is: ${endpoint}`);

    const config = {
        headers: {
            'x-api-key': apiKey
        },
        // 2. Query Parameter: Appends the page details (e.g., ?page=2)
        params: {
            page: pageNumber
        }
    };

    try {
        const { data, status, statusText, headers } = await axios.get(endpoint, config);

        console.log(`Response Status: ${status} ${statusText}`);
        console.log('Response Headers:', headers);

        const cookies = headers['set-cookie'];
        console.log('Response Cookies:', cookies ?? 'No cookies returned');

        console.log(`Specific ${resourceName} (ID: ${userId}) from Page ${pageNumber}:`, data);
    } catch (error) {
        const errorStatus = error.response?.status ?? 'Unknown Status';
        const errorStatusText = error.response?.statusText ?? 'Unknown Error';
        const errorHeaders = error.response?.headers;

        console.error(`Fetch failed (${errorStatus} ${errorStatusText}):`, error.message);
        if (errorHeaders) console.error('Error Headers:', errorHeaders);
    }
}

// Example usage: Fetching user ID 3 from page number 2
fetchSpecificUserFromPage('users', 3, 2);
