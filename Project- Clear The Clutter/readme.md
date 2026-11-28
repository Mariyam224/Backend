## 📁 Project Description

**Node.js File Organizer** is a simple Node.js application designed to organize files within a directory by automatically sorting them into separate folders based on their file extensions.

The application scans the specified directory, identifies the file types, creates corresponding folders (if they don't already exist), and moves each file into its respective folder.

### Example

**Before organizing:**


test_folder/
├── name.jpg
├── name.png
├── img.png
├── marry.zip
├── rohan.zip
├── cat.jpg
├── this.pdf
└── imran.pdf
```

**After organizing:**


test_folder/
├── jpg/
│   ├── name.jpg
│   └── cat.jpg
├── png/
│   ├── name.png
│   └── img.png
├── zip/
│   ├── marry.zip
│   └── rohan.zip
└── pdf/
    ├── this.pdf
    └── imran.pdf


### Key Features

- Automatically identifies files based on their extensions.
- Creates separate folders for different file types.
- Moves files into their respective folders.
- Keeps directories clean and organized.
- Supports configurable file categories and extensions.

### Key Takeaways-:

// Synchronous vs Asynchronous File System Operations

// 1. fs.readdirSync()
// - Executes synchronously.
// - Blocks execution until the operation completes.
// - Returns the result directly.
// - Does not require await.

// 2. fs.promises.readdir()
// - Executes asynchronously.
// - Returns a Promise.
// - Use await inside an async function to get the result.
// - Allows Node.js to handle other work while waiting.



### Commands Used-:

1) npm init 
2) npm install -g nodemon