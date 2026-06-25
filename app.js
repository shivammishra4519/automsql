import {
    searchNumber,
    closeBrowser
} from "./index.js";
import fs from "fs";


const FILE = "./last_number.txt";
const DEFAULT_START = 6307344080n;
const END = 9999999999n;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Last saved number read karo
function getStartNumber() {
    if (fs.existsSync(FILE)) {
        const saved = fs.readFileSync(FILE, "utf8").trim();

        if (saved) {
            return BigInt(saved);
        }
    }

    return DEFAULT_START;
}

// Current number save karo
function saveNumber(number) {
    fs.writeFileSync(FILE, number.toString(), "utf8");
}

async function generateNumbers() {
    let start = getStartNumber();

    console.log(`Starting from: ${start + 1n}`);

    for (let num = start + 1n; num <= END; num++) {
        const mobile = num.toString();

        try {
            console.log("Checking:", mobile);

            await searchNumber(mobile);

            // Success ke baad number save karo
            saveNumber(num);

            await sleep(10);
        } catch (err) {
            console.error(`Error on ${mobile}:`, err.message);

            // Error ke baad bhi current number save kar do
            saveNumber(num);

            // 2 sec wait karke next number try karo
            await sleep(2000);
        }
    }

    console.log("Completed.");
}

generateNumbers();