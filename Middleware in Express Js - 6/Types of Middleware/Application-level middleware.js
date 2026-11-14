

// Difference between importing and mounting a router in Express.js:
// • require (Importing): This is purely a JavaScript/Node.js feature. It just grabs the code from your sub-file (like about.js) and dumps it into a variable inside main.js. At this point, the internet and Express have no idea it exists.
// • app.use (Mounting): This is the Express-specific feature. It takes that variable you just imported and plugs it directly into the website's URL system at the path you specify.

// 1-  Application-level Middleware is created using the app.use() and app.METHOD() functions,
//  where METHOD is the HTTP method of the request that the middleware function handles (such as GET, POST, and so on). For example:


//  Middleware without a mount path
//  The following middleware function runs every time the app receives a request:

//Example:

// const express = require('express');
// const app = express();
// const port = 3000;  

// app.use((req, res, next) => {
//   console.log('Time:', Date.now());
//   next();
// });

//  app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });


// Middleware mounted on a path
// The following middleware function runs for any type of HTTP request on the /user/:id path:

// const express = require('express');
// const app = express();
// const port = 3000;  


// app.use('/user/:id', (req, res, next) => {
//   console.log('Request Type:', req.method);
//   next();
// });

//  app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });



// Middleware sub-stacks
//  Multiple middleware functions can be loaded together at a mount point to form a middleware sub-stack. This example prints request info for any type of HTTP request to the /user/:id path:

// Example:

// const express = require('express');
// const app = express();
// const port = 3000;
// app.use(
//   '/user/:id',
//   (req, res, next) => {
//     console.log('Request URL:', req.originalUrl);
//     next();
//   },
//   (req, res, next) => {
//     console.log('Request Type:', req.method);
//     next();
//   }
// );
// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });


// Multiple Route Handlers: You can provide multiple callback functions that behave like middleware to handle a route. For example:

// const express = require('express');
// const app = express();
// const port = 3000;

// app.get(
//   '/user/:id',
//   (req, res, next) => {
//     console.log('ID:', req.params.id);
//     next();
//   },
//   (req, res) => {
//     res.send('User Info');
//   }
// );

// // handler for the /user/:id path, which prints the user ID
// app.get('/user/:id', (req, res) => {
//   res.send(req.params.id);
// });

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });


// Skipping to the next route
// Call next('route') to skip the remaining middleware functions in a router middleware stack and pass control to the next route.

// Example:

// const express = require('express');
// const app = express();
// const port = 3000;

// app.get(
//   '/user/:id',
//   (req, res, next) => {
//     // if the user ID is 5, skip to the next route
//     if (req.params.id === '5') next('route');
//     // otherwise pass the control to the next middleware function in this stack
//     else next();
//   },
//   (req, res) => {
//     // send a regular response
//     res.send('regular');
//   }
// );

// // handler for the /user/:id path, which sends a special response
// app.get('/user/:id', (req, res) => {
//   res.send('special');
// });

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });
