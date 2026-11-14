
// Use third-party middleware to add functionality to Express apps.

//  Install the Node.js module for the required functionality, then load it in your app at the application level or at the router level.

//The following example illustrates installing and loading the cookie-parsing middleware function cookie-parser:

// npm install cookie-parser - install the cookie-parser module

// Example of loading the cookie-parser middleware function at the application level:


// Notes-: 

/*
   COOKIES IN EXPRESS.JS

   1. cookie-parser:
      - Import cookie-parser module.
      - app.use(cookieParser()) registers middleware.
      - Parses incoming cookies and makes them available in req.cookies.

   2. Setting Cookies:
      - res.cookie('username', 'JohnDoe')
      - Sets a cookie in the HTTP response.
      - 'username' = cookie name (key).
      - 'JohnDoe' = cookie value.
      - Browser stores the cookie.

   3. Reading Cookies:
      - req.cookies accesses parsed cookies.
      - req.cookies.username accesses a specific cookie.
      - cookie-parser is required to parse incoming cookies.

   4. req vs res:
      - req (Request): Data received from the client.
      - res (Response): Data sent from the server to the client.
      - res.cookie() sends cookies to the browser.

   5. Multiple Cookies:
      - Different cookie names can be stored together.
      - Example: username = JohnDoe, age = 22.
      - Access individually using req.cookies.username and req.cookies.age.

   6. Duplicate Cookie Names:
      - Same name + domain + path = same cookie.
      - Setting it again replaces its previous value.

   7. Cookie Flow:
      - Server sets cookie using res.cookie().
      - Browser stores the cookie.
      - Browser sends it with subsequent requests.
      - cookie-parser parses it.
      - Server accesses it using req.cookies.

   IMPORTANT:
   - Cookies are stored in the browser, not directly in the server.
   - Without cookie-parser, req.cookies is undefined.
*/




const express = require('express');
const app = express();
const port = 3000;
const cookieParser = require('cookie-parser');

// Load the cookie-parsing middleware first
app.use(cookieParser());

// 1. Route to SET a cookie
app.get('/set-cookie', (req, res) => {
  res.cookie('username', 'JohnDoe');
  res.cookie('username', 'Alice')
  res.send('Cookie has been set! Now go to http://localhost:3000/get-cookie');
});

// 2. Route to READ and display the cookie
app.get('/get-cookie', (req, res) => {
  console.log('Cookies in terminal:', req.cookies);
  res.send(`Cookie value is: ${JSON.stringify(req.cookies)}`);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


