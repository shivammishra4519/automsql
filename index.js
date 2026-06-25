import puppeteer from "puppeteer";
import db from "./db.js";

let browser = null;

const URL = "https://priyanshutechsolutions.online/osint.php";

const inputSelector =
    'input[placeholder="Enter 10-digit Mobile Number"]';

const buttonSelector = "button";

export async function init() {

    if (browser) return;

    browser = await puppeteer.launch({
        headless: false,
        executablePath:
            "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        defaultViewport: null,
        args: ["--start-maximized"]
    });

    console.log("✅ Automation Ready");
}

export async function searchNumber(mobile) {

    await init();

    console.log(`Searching : ${mobile}`);

    // Check if already exists
    const [rows] = await db.execute(
        "SELECT id FROM mobile_details WHERE searchedNumber = ? LIMIT 1",
        [mobile]
    );

    if (rows.length > 0) {
        console.log("Already Exists");
        return rows[0];
    }

    const page = await browser.newPage();

    try {

        await page.goto(URL, {
            waitUntil: "networkidle2",
            timeout: 60000
        });

        await page.waitForSelector(inputSelector);

        await page.type(inputSelector, mobile, {
            delay: 50
        });

        await Promise.allSettled([
            page.waitForNavigation({
                waitUntil: "networkidle2",
                timeout: 30000
            }),
            page.click(buttonSelector)
        ]);

        await new Promise(resolve => setTimeout(resolve, 1500));

        const body = await page.evaluate(() => document.body.innerText);

        const notFound = body.includes("No data found");

        let result = null;

        if (!notFound) {

            const index = body.indexOf("NUMBER LOOKUP RESULT");

            result = index === -1
                ? body
                : body.substring(index).trim();

        }

        await db.execute(
            `INSERT INTO mobile_details
            (searchedNumber, status, result)
            VALUES (?, ?, ?)`,
            [
                mobile,
                notFound ? "NOT_FOUND" : "FOUND",
                result
            ]
        );

        console.log(`${mobile} Saved`);

        return {
            searchedNumber: mobile,
            status: notFound ? "NOT_FOUND" : "FOUND",
            result
        };

    } finally {

        await page.close();

    }

}

export async function closeBrowser() {

    if (browser) {

        await browser.close();

        browser = null;

    }

}