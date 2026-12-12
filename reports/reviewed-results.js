// Reviewed results of the automated run on 13 Dec 2026, ~00:50 IST (Playwright 1.66, Chromium, 1280px).
// The run's JSON log was not kept, but Playwright's failure folder (test-results/) was:
// it lists exactly which tests failed and why. Results below combine those failure logs
// with a human review of every screenshot in evidence/.
// Used by scripts/build-reviewed-report.js to fill docs/execution-sheet.csv and reports/execution-results.md.

module.exports = {
  run: '13 Dec 2026, ~00:50 IST · Playwright 1.66 · Chromium · 1280px · Windows 11',
  results: {
    'TC-01': ['PASS', 'Landed on Products page (/inventory.html) with 6 products.', 'TC-01.png'],
    'TC-02': ['PASS', 'Error shown: "Epic sadface: Username is required". Stayed on login page.', 'TC-02.png'],
    'TC-03': ['PASS', 'Error shown: "Epic sadface: Password is required".', 'TC-03.png'],
    'TC-04': ['PASS', 'Error shown: "Epic sadface: Username and password do not match any user in this service". Note: message text overflows the red banner and is clipped (see BUG-04).', 'TC-04.png'],
    'TC-05': ['PASS', 'Error shown: "Epic sadface: Sorry, this user has been locked out." Stayed on login page.', 'TC-05.png'],
    'TC-06': ['PASS', 'Error banner removed after clicking X.', 'TC-06.png'],
    'TC-07': ['PASS', "Redirected to login with \"Epic sadface: You can only access '/inventory.html' when you are logged in.\" Text clipped in banner (see BUG-04).", 'TC-07.png'],
    'TC-08': ['PASS', 'After logout, opening /inventory.html redirected to login with the same "when you are logged in" error.', 'TC-08.png'],
    'TC-09': ['PASS', 'All 6 cards show name, description, $ price, image and "Add to cart" button. (The script itself failed here: it counted the cards before the page had rendered. Script fixed; result taken from the screenshot.)', 'TC-09.png'],
    'TC-10': ['PASS', 'Default order A–Z: Backpack, Bike Light, Bolt T-Shirt, Fleece Jacket, Onesie, Test.allTheThings() T-Shirt (Red).', 'TC-10.png'],
    'TC-11': ['PASS', 'Z–A order: Test.allTheThings() T-Shirt, Onesie, Fleece Jacket, Bolt T-Shirt, Bike Light, Backpack.', 'TC-11.png'],
    'TC-12': ['PASS', 'Prices low→high: 7.99, 9.99, 15.99, 15.99, 29.99, 49.99.', 'TC-12.png'],
    'TC-13': ['PASS', 'Prices high→low: 49.99, 29.99, 15.99, 15.99, 9.99, 7.99.', 'TC-13.png'],
    'TC-14': ['PASS', 'Detail page shows "Sauce Labs Backpack" $29.99, same as the listing; "Back to products" link present.', 'TC-14.png'],
    'TC-15': ['SCRIPT ERROR', 'The item was added (the button changed to "Remove"), but the script stopped on an ambiguous locator before checking the badge. Script fixed; needs a re-run.', null],
    'TC-16': ['PASS', 'Badge "3"; cart lists Backpack, Bike Light, Bolt T-Shirt, each qty 1.', 'TC-16.png'],
    'TC-17': ['PASS', 'After removing Bike Light: cart shows Backpack and Bolt T-Shirt; badge "2".', 'TC-17.png'],
    'TC-18': ['PASS', 'After reload: badge "1", Backpack button still shows "Remove".', 'TC-18.png'],
    'TC-19': ['PASS', 'Error shown: "Error: First Name is required"; stayed on Your Information.', 'TC-19.png'],
    'TC-20': ['PASS', 'Error shown: "Error: Last Name is required".', 'TC-20.png'],
    'TC-21': ['PASS', 'Error shown: "Error: Postal Code is required".', 'TC-21.png'],
    'TC-22': ['PASS', 'Items $29.99 + $15.99 = $45.98 = Item total. Tax $3.68. Total $49.66 = $45.98 + $3.68.', 'TC-22.png'],
    'TC-23': ['PASS', '"Thank you for your order!" shown; cart badge gone.', 'TC-23.png'],
    'TC-24': ['PASS', 'After Cancel on overview: back on Products page, badge still "1".', 'TC-24.png'],
    'TC-25': ['FAIL', 'With an empty cart, Checkout was allowed and Finish showed "Thank you for your order!" (see BUG-01).', 'TC-25.png'],
    'TC-26': ['FAIL', 'Spaces-only First Name, Last Name and Postal Code were accepted: no error, and checkout moved on to the Overview page (see BUG-05).', 'TC-26-failure.png'],
    'TC-27': ['PASS', 'No browser pop-up appeared (script listened for dialogs and saw none); order completed with "Thank you for your order!".', 'TC-27.png'],
    'TC-28': ['FAIL', 'problem_user: all 6 products show the same dog photo (BUG-02). After choosing "Name (Z to A)" the list and dropdown still show A–Z order (BUG-03).', 'TC-28.png'],
    'TC-29': ['FAIL', 'error_user reached Checkout: Overview, but no order confirmation appeared after Finish; the page stayed on Overview (see BUG-06).', 'TC-29-failure.png'],
    'TC-30': ['FAIL', 'Products page appeared 5.12 s after clicking Login (limit 3 s) (see BUG-07).', 'TC-30.png'],
  },
};
