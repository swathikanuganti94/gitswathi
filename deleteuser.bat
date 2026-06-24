@echo off
cls

echo Sending DELETE request to remove user...

:: 1. Execute DELETE with curl and use -w to output ONLY the HTTP response status code to a temp file
curl -s -X DELETE "https://reqres.in/api/users/3" -H "x-api-key: free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov" --ssl-no-revoke -w "%%{http_code}" -o nul > temp_delete.txt

:: 2. Read the status code from the temporary file into a CMD variable
FOR /F "delims=" %%A IN (temp_delete.txt) DO SET "StatusCode=%%A"
del temp_delete.txt

:: 3. Print out the status code to confirm it works
echo HTTP Status Code: %StatusCode%

:: 4. Save a log file confirming the deletion status (204.txt)
(echo User deleted. Server status code: %StatusCode%) > "%StatusCode%.txt"

echo File %StatusCode%.txt has been created successfully!
pause
