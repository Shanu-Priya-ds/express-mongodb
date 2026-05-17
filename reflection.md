## Why is it important to whitelist IP addresses in a real-world production environment? What are the risks of allowing connections from anywhere (0.0.0.0/0)?
 - To allow DB access only to the authorized IP address
 - Anyone can who knows the DB details like connectionstring can access the DB which is really a security threat to the data stored in dB
## What is the purpose of the dotenv package? What other methods could you use to manage environment variables in a production environment (e.g., in a cloud hosting service)?
 - To read the environment variable from .env file.
 - Cloud platforms provide their in-built environment variable mangement and most hosting platforms let us set the variables through their dashboard.
## If your application failed to connect, what are the first few steps you would take to debug the issue?
 - Check if the route is defined and route URL I typed in browser is correct
 - Look at the console logs and find the line number from where the error is being thrown.
 - If needed more console logs for detailed error message.
 - Check if the issue is with the code or external db connection/or API response error