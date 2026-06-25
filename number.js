const START = 6307344056n;
const END = 9999999999n;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function generateNumbers() {
    for (let num = START + 1n; num <= END; num++) {
        const mobile = num.toString();

        console.log("Checking:", mobile);

        // Yahan apna API call ya function call karna
        // await checkNumber(mobile);

        await sleep(2000);
    }
}

generateNumbers();