@echo off
:: 1. Clear the screen for a clean look
cls

echo Sending POST request to create user...

:: 2. Call the API, parse the JSON, and save the created name into a CMD variable
FOR /F "usebackq delims=" %%A IN (`powershell -Command "(Invoke-WebRequest -Uri 'https://reqres.in/api/users' -Method Post -Headers @{'x-api-key'='free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov'} -ContentType 'application/json' -Body '{\"name\": \"morpheus\", \"job\": \"leader\"}' | ConvertFrom-Json).name"`) DO SET "NewName=%%A"

:: 3. Confirm the variable has the name
echo Extracted Name: %NewName%

:: 4. Save the name into a text file named after the user (morpheus.txt)
(echo %NewName%)>%NewName%.txt

echo File %NewName%.txt has been created successfully!
pause
