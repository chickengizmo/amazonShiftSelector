import puppeteer from 'puppeteer';

//console.time('huehue');

(async() => {
const browser = await puppeteer.launch({
	userDataDir: '/home/joel/.cache/puppeteer/chrome'}); // Headless 
	//userDataDir: '/home/joel/.cache/puppeteer/chrome', Run non-headless, for debug
	 //headless: false});

const page = await browser.newPage();
await page.goto('https://atoz.amazon.work/shifts/schedule/find');

	if ((await page.$('.login-page') !== null)) {
	await page.type('#login', 'yourLogin');
	await page.type('#password', 'yourPassword');
	await page.click('#buttonLogin');
	await page.waitForSelector('#atoz-shift-management-page-root');
	}

	console.log('logged in!');
	await page.waitForNavigation({ waitUntil: 'networkidle2' });

//console.timeEnd('huehue');
let shiftExists = await page.$('[data-test-id*="number-of-shifts"]');

if ((shiftExists != null)) {

	await page.click('[data-test-id*="number-of-shifts"]');
	//await page.click('[data-testid*="16:45:00"]');
	await page.click('[aria-label~=Add]');
	console.log('Shift Secured 8)');
	/* let selectorExists  = await page.$('[data-testid*="16:45:00"]');

	if ((selectorExists !=- null)) {
		await page.click('[data-testid*="16:45:00"] [aria-label~=Add]');
	}

	if ((selectorExists2 !=- null)) {
		await page.click('[data-testid*="20:00:00"] [aria-label~=Add]');
	}

	if ((selectorExists3 !=- null)) {
		await page.click('[data-testid*="23:15:00"] [aria-label~=Add]');
	}
	*/
}

console.log(new Date().toLocaleString([], { month: '2-digit', day: '2-digit', hour: '2-digit', minute: "2-digit" }));

browser.close();

})();

// console.timeEnd('huehue');
