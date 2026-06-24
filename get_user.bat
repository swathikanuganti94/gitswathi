@echo off
:: 1. Clear the screen for a clean look
cls

echo Fetching data from API...

:: 2. Call the API, parse the JSON, and save the first name into a CMD variable
FOR /F "usebackq delims=" %%A IN (`powershell -Command "(Invoke-WebRequest -Uri 'https://reqres.in/api/users/2' -Headers @{'x-api-key'='free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov'} | ConvertFrom-Json).data.first_name"`) DO SET "FirstName=%%A"

:: 3. Confirm the variable has the name
echo Extracted Name: %FirstName%

:: 4. Save the name into a text file named after the user (janet.txt)
(echo %FirstName%)>%FirstName%.txt

echo File %FirstName%.txt has been created successfully!
pause
