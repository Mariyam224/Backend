
// Step-1 : Create a test folder 

const fs = require('fs')
const path = require('path');

// console.log("Creating Test Folder")
// const targetDir = path.join(__dirname, 'test folder');
// const files = fs.mkdirSync(targetDir); // to read the files in the test folder

// console.log("Test Folder Created")


// Step-2 : Read the test folder

// const readDir = fs.readdirSync(targetDir)
// console.log(readDir)


// Step-3 : Try to automatically add sample files

// Step-4 : Read files and identify extensions

async function Organizefiles() {
    const targetDir = path.join(__dirname, 'test folder');
    const entries = await fs.promises.readdir(targetDir, {withFileTypes: true});
    
    const files = entries
    .filter(entry => entry.isFile())
    .map(entry => entry.name);

    for (const file of files) {
        console.log(`${file} -> ${path.extname(file)}`);
    }

    // Step-5: Accessing categories.json file

    // Method A
    // console.log('Categories:');
    // const categories = require('./categories.json');
    // console.log(categories);

    // Method B
    const categoryPath = path.join(__dirname, 'categories.json');
    const categoryData = await fs.promises.readFile(categoryPath, 'utf-8');
    const categories = JSON.parse(categoryData);
    console.log(categories);

    // Step-6: Logic to match files with categories

    for (const file of files) {
        const extension = path.extname(file);

        for (const [categoryName, extensions] of Object.entries(categories)) {
            if (extensions.includes(extension)) {
                console.log(`${file} belongs to ${categoryName}`);
            }
        }
    }

    // Step-7: Create category folder

    for (const categoryName of Object.keys(categories)) {
        const folderPath = path.join(targetDir, categoryName);

        await fs.promises.mkdir(folderPath, { recursive: true });
    }

    // Step-8: Moving files into their respective folders

    for (const file of files) {
        const extension = path.extname(file);
        let matched = false;

        for (const [categoryName, extensions] of Object.entries(categories)) {
            if (extensions.includes(extension)) {
                const sourcePath = path.join(targetDir, file);
                const destinationPath = path.join(targetDir, categoryName, file);

                await fs.promises.rename(sourcePath, destinationPath);

                matched = true;
            }
        }

        if (!matched) {
            await fs.promises.mkdir(
                path.join(targetDir, 'Others'),
                { recursive: true }
            );

            const sourcePath = path.join(targetDir, file);
            const destinationPath = path.join(targetDir, 'Others', file);

            await fs.promises.rename(sourcePath, destinationPath);
        }
    }
}
Organizefiles();

