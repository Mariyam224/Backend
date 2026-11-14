// Error-handling middleware

// Define error-handling middleware functions in the same way as other
// middleware functions, except with four arguments  instead of three,
// specifically with the signature (err, req, res, next):

// const express = require('express');
// const app = express();
// const port = 3000;

// // 1. Routes come FIRST
// app.get('/', (req, res) => {
//     res.send('Hello World!');
// });

// // Example route to test an error
// app.get('/break', (req, res) => {
//     throw new Error('Test error!');
// });

// // 2. Error-handling middleware goes LAST (after all routes)
// app.use((err, req, res, next) => {
//     console.error(err.stack);
//     res.status(500).send('Something broke!');
// });

// // 3. Start the server
// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`);
// });

// When your error-handling middleware is placed at the top of the stack, before any routes. Express will never reach your routes, and your error handler will always run first. This is not what you want.

// • Normal flow: When you visit http://localhost:3000/, Express skips the 4-argument error handler and runs app.get('/') normally.
// • Error flow: When an error happens in app.get('/break'), Express jumps forward to the next middleware with 4 parameters (err, req, res, next).
// • If none exists below the route, your custom message ("Something broke!") will never run.



// When Your Handler is Placed Below the Route (Works)

// When you move the error handler to the bottom, the downward search finds it.
// 1. Line 17 (Route): A user visits /break, and an error is thrown.
// 2. Line 22 (Error Handler): Express looks below Line 17, finds your (err, req, res, next) function, and runs "Something broke!".
