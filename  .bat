@echo off
cls
echo Sending POST request to create user...

:: 1. Call the API, extract the name, and output to a temporary file
curl -s -X POST "https://reqres.in" -H "x-api-key: free_user_3F4Mcm2Qkh6GeqGFcmAWSFGZ4ov" -H "Content-Type: application/json" -d "{\"name\": \"morpheus\", \"job\": \"leader\"}" --ssl-no-revoke | powershell -Command "(ConvertFrom-Json ($input | Out-String)).name" > temp_name.txt

:: 2. Read the text from the temporary file into the CMD variable, then delete the temp file
FOR /F "delims=" %%A IN (temp_name.txt) DO SET "NewName=%%A"
del temp_name.txt

:: 3. Print out the extracted variable to confirm it works
echo Extracted Name: %NewName%

:: 4. Create the final permanent text file (morpheus.txt)
(echo %NewName%) > %NewName%.txt
echo Saved to text file: %NewName%.txt

:: 5. Create a copy of this script named after the user (morpheus.bat)
copy "%~f0" "%NewName%.bat" >nul
echo Generated new script file: %NewName%.bat

pause
