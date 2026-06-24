@echo off
cls

echo Sending PUT request to update user details...

:: 1. Run the request and parse the response safely inside PowerShell using Invoke-RestMethod
powershell -Command "$resp = Invoke-RestMethod -Uri 'https://reqres.in/api/users/2' -Method Put -Headers @{'x-api-key'='free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov'} -ContentType 'application/json' -Body '{\"name\":\"morpheus-upgraded\",\"job\":\"zion resident\"}'; $resp.name" > temp_put.txt

:: 2. Read the text from the temporary file into the CMD variable, then clean up the file
FOR /F "delims=" %%A IN (temp_put.txt) DO SET "UpdatedName=%%A"
del temp_put.txt

:: 3. Confirm the variable has the name populated
echo Extracted Name: %UpdatedName%

:: 4. Save the name into a permanent text file named after the updated user
(echo %UpdatedName%) > "%UpdatedName%.txt"

echo File %UpdatedName%.txt has been created successfully!
pause
