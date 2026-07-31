import puppeteer from 'puppeteer';

(async () => {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080 });
  
  console.log('Navigating to http://localhost:3001 ...');
  await page.goto('http://localhost:3001', { waitUntil: 'networkidle0' });
  
  console.log('Waiting for the 7s page loader to finish...');
  await new Promise(r => setTimeout(r, 8000));

  console.log('Measuring layout...');
  const container = await page.evaluate(() => {
    // get first container (header inner)
    const el = document.querySelector('header .container, header [class*="container"]'); 
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return { width: rect.width, left: rect.left, className: el.className };
  });

  const shopLeft = await page.evaluate(() => {
    // Find the Shop by Category title/subtitle
    const els = Array.from(document.querySelectorAll('*'));
    const discoverText = els.find(el => el.textContent === 'DISCOVER YOUR PERFECT PIECE');
    if (!discoverText) return null;
    const rect = discoverText.getBoundingClientRect();
    return { left: rect.left, width: rect.width, tagName: discoverText.tagName };
  });
  
  const shopRight = await page.evaluate(() => {
    // Find the right column pill
    const els = Array.from(document.querySelectorAll('*'));
    const vendorText = els.find(el => el.textContent === 'PRODUCT VENDOR');
    if (!vendorText) return null;
    const rect = vendorText.getBoundingClientRect();
    return { left: rect.left };
  });

  console.log('Header Container Metrics:', container);
  console.log('Shop by Category Left Text (DISCOVER YOUR...):', shopLeft);
  console.log('Shop by Category Right Column (PRODUCT VENDOR):', shopRight);

  await browser.close();
})();
