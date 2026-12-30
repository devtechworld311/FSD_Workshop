import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

const filePath = fileURLToPath(new URL("./data.txt", import.meta.url));

// Create a file
async function createFile(content) {
    try {
        await fs.writeFile(filePath, content, "utf8");
        console.log("File created successfully!");
    } catch (err) {
        console.error("Error creating file:", err.message);
    }
}

// Read a file
async function readFile() {
    try {
        const data = await fs.readFile(filePath, "utf8");
        console.log("File Content:\n", data);
        return data;
    } catch (err) {
        console.error("Error reading file:", err.message);
    }
}

// Append content to a file
async function appendFile(content) {
    try {
        await fs.appendFile(filePath, content, "utf8");
        console.log("Content appended successfully!");
    } catch (err) {
        console.error("Error appending file:", err.message);
    }
}

// Delete a file
async function deleteFile() {
    try {
        await fs.unlink(filePath);
        console.log("File deleted successfully!");
    } catch (err) {
        console.error("Error deleting file:", err.message);
    }
}

// Execute file operations
await createFile("Welcome to Backend!");
await readFile();

await appendFile("\nLearning Node.js File System.");
await readFile();