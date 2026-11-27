
// Step-1 : Create a test folder 

const fs = require('fs')
const path = require('path')

// console.log("Creating Test Folder")
// const targetDir = path.join(__dirname, 'test folder');
// const files = fs.mkdirSync(targetDir); // to read the files in the test folder

// console.log("Test Folder Created")


// Step-2 : Read the test folder

const readDir = fs.readdirSync(targetDir)
console.log(readDir)


// Step-3 : Try to automatically add sample files

