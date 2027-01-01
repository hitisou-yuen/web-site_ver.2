const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
    const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH });
    const errors = [];
    for (const width of [390, 1440]) {
        const context = await browser.newContext({ viewport: { width, height: 900 } });
        const page = await context.newPage();
        page.on('pageerror', error => errors.push(error.message));
        await page.clock.install({ time: new Date('2026-12-11T03:00:00Z') });
        await page.route('https://line.me/**', route => route.abort());
        for (const file of ['index', 'access', 'bbq', 'dogrun', 'fishing', 'restaurant', 'simulation', 'story']) {
            await page.goto('http://127.0.0.1:3017/' + file + '.html');
            await page.waitForSelector('#res-plan', { state: 'attached' });
            assert.equal(await page.locator('#res-plan option').count(), 3);
            assert.equal(await page.locator('#res-time option').count(), 10);
            assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true, `${file} overflow ${width}`);
        }
        await page.goto('http://127.0.0.1:3017/index.html');
        await page.locator('#sticky-reservation-btn').click();
        await page.locator('#res-plan').selectOption('手ぶらBBQ');
        assert.equal(await page.locator('#res-dog').isVisible(), true);
        await page.locator('#res-dog').fill('3');
        await page.locator('#res-bbq-plan').selectOption({ index: 1 });
        await page.locator('#res-plan').selectOption('レストラン');
        assert.equal(await page.locator('#res-dog').isVisible(), false);
        assert.equal(await page.locator('#res-dog').isDisabled(), true);
        assert.equal(await page.locator('#res-bbq-plan').inputValue(), '');
        await page.locator('.res-cal-day[data-date="2026-12-15"]').click({ force: true });
        assert.equal(await page.locator('#res-date').inputValue(), '');
        assert.ok((await page.locator('#res-error-date').textContent()).includes('申し訳ございません'));
        assert.ok((await page.locator('#res-error-date').textContent()).includes('定休日'));
        await page.locator('.res-cal-day[data-date="2026-12-12"]').click();
        assert.equal(await page.locator('#res-date').inputValue(), '2026-12-12');
        await page.locator('#res-submit-btn').click();
        assert.equal(await page.locator('#res-error-time').isVisible(), true);
        await page.locator('#res-time').selectOption('14:00');
        assert.equal(await page.locator('#res-error-time').isVisible(), false);
        await page.locator('#res-adult').fill('0');
        await page.locator('#res-infant').fill('1');
        await page.locator('#res-name').fill('動作確認');
        await page.locator('#res-phone').fill('09012345678');
        await page.locator('#res-policy').check();
        await page.evaluate(() => { window.open = url => { window.testLineUrl = url; }; });
        await page.locator('#res-submit-btn').click();
        await page.locator('#res-confirm-send-btn').click();
        const message = decodeURIComponent(await page.evaluate(() => window.testLineUrl));
        assert.ok(message.includes('乳児（1歳未満）1名'));
        assert.ok(message.includes('未確定'));
        assert.ok(!message.includes('BBQコース'));
        assert.ok(!message.includes('犬:'));
        await page.screenshot({ path: path.resolve('../reservation-' + width + '.png'), fullPage: false });
        await page.locator('.modal-close-btn').click();
        await page.evaluate(() => {
            SiteConfig.notices = [{ visible: true, start: '2026-12-11', end: '2026-12-11', importance: 'important', title: '<img src=x onerror=alert(1)>', body: '<script>alert(1)</script>', link: 'javascript:alert(1)' }];
            initNotices();
        });
        assert.equal(await page.locator('.site-notices img, .site-notices script, .site-notices a').count(), 0);
        assert.ok((await page.locator('.site-notices').textContent()).includes('<script>'));
        await context.close();
    }
    await browser.close();
    assert.deepEqual(errors, []);
    console.log('PASS desktop/mobile: 8 pages, modal, input conditions, intercepted LINE message, notice injection');
})().catch(error => { console.error(error); process.exit(1); });
