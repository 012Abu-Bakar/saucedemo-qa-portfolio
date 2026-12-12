// Single source of truth for the test cases.
// - tests/saucedemo.spec.js runs them (by ID)
// - scripts/build-test-cases.js turns this list into docs/test-cases.md and docs/test-cases.csv
// If you change a case, change it here so the docs and the automation never drift apart.

module.exports = [
  // ---------------- LOGIN ----------------
  {
    id: 'TC-01', area: 'Login', priority: 'P1', type: 'Positive',
    title: 'Valid login with standard user',
    preconditions: 'On the login page',
    steps: ['Enter username "standard_user"', 'Enter the demo password', 'Click Login'],
    expected: 'User lands on /inventory.html and the page title shows "Products".',
  },
  {
    id: 'TC-02', area: 'Login', priority: 'P2', type: 'Negative',
    title: 'Login with both fields empty',
    preconditions: 'On the login page',
    steps: ['Leave username and password empty', 'Click Login'],
    expected: 'Error "Epic sadface: Username is required" is shown; user stays on the login page.',
  },
  {
    id: 'TC-03', area: 'Login', priority: 'P2', type: 'Negative',
    title: 'Login with username but no password',
    preconditions: 'On the login page',
    steps: ['Enter username "standard_user"', 'Leave password empty', 'Click Login'],
    expected: 'Error "Epic sadface: Password is required" is shown.',
  },
  {
    id: 'TC-04', area: 'Login', priority: 'P1', type: 'Negative',
    title: 'Login with wrong password',
    preconditions: 'On the login page',
    steps: ['Enter username "standard_user"', 'Enter password "wrong_password"', 'Click Login'],
    expected: 'Error "Epic sadface: Username and password do not match any user in this service" is shown.',
  },
  {
    id: 'TC-05', area: 'Login', priority: 'P1', type: 'Negative',
    title: 'Locked-out user cannot log in',
    preconditions: 'On the login page',
    steps: ['Enter username "locked_out_user"', 'Enter the demo password', 'Click Login'],
    expected: 'Error "Epic sadface: Sorry, this user has been locked out." is shown; user stays on the login page.',
  },
  {
    id: 'TC-06', area: 'Login', priority: 'P3', type: 'UI',
    title: 'Login error message can be dismissed',
    preconditions: 'A login error is visible (e.g. after TC-02)',
    steps: ['Click Login with empty fields', 'Click the X button on the error message'],
    expected: 'The error message disappears.',
  },
  {
    id: 'TC-07', area: 'Login', priority: 'P1', type: 'Security (basic)',
    title: 'Inventory page cannot be opened without logging in',
    preconditions: 'Not logged in (fresh browser)',
    steps: ['Open https://www.saucedemo.com/inventory.html directly'],
    expected: "User is sent to the login page with \"Epic sadface: You can only access '/inventory.html' when you are logged in.\"",
  },
  {
    id: 'TC-08', area: 'Login', priority: 'P1', type: 'Security (basic)',
    title: 'Logout ends the session',
    preconditions: 'Logged in as standard_user',
    steps: ['Open the menu', 'Click Logout', 'Open /inventory.html directly'],
    expected: 'After logout the user is on the login page, and opening /inventory.html redirects back to login.',
  },

  // ---------------- PRODUCTS ----------------
  {
    id: 'TC-09', area: 'Products', priority: 'P2', type: 'Positive',
    title: 'Every product card shows complete information',
    preconditions: 'Logged in as standard_user',
    steps: ['Look at every product card on the inventory page'],
    expected: 'Each card has a name, a description, a price starting with "$", an image and an "Add to cart" button.',
  },
  {
    id: 'TC-10', area: 'Products', priority: 'P2', type: 'Positive',
    title: 'Default sort is Name (A to Z)',
    preconditions: 'Logged in as standard_user',
    steps: ['Open the inventory page without changing the sort'],
    expected: 'Products are listed alphabetically A to Z.',
  },
  {
    id: 'TC-11', area: 'Products', priority: 'P2', type: 'Positive',
    title: 'Sort by Name (Z to A)',
    preconditions: 'Logged in as standard_user',
    steps: ['Choose "Name (Z to A)" in the sort dropdown'],
    expected: 'Products are listed alphabetically Z to A.',
  },
  {
    id: 'TC-12', area: 'Products', priority: 'P2', type: 'Positive',
    title: 'Sort by Price (low to high)',
    preconditions: 'Logged in as standard_user',
    steps: ['Choose "Price (low to high)" in the sort dropdown'],
    expected: 'Prices are in ascending order.',
  },
  {
    id: 'TC-13', area: 'Products', priority: 'P2', type: 'Positive',
    title: 'Sort by Price (high to low)',
    preconditions: 'Logged in as standard_user',
    steps: ['Choose "Price (high to low)" in the sort dropdown'],
    expected: 'Prices are in descending order.',
  },
  {
    id: 'TC-14', area: 'Products', priority: 'P2', type: 'Positive',
    title: 'Product detail page matches the listing',
    preconditions: 'Logged in as standard_user',
    steps: ['Note the name and price of the first product', 'Click its name', 'Compare, then click "Back to products"'],
    expected: 'Detail page shows the same name and price; "Back to products" returns to the inventory page.',
  },

  // ---------------- CART ----------------
  {
    id: 'TC-15', area: 'Cart', priority: 'P1', type: 'Positive',
    title: 'Add one item to the cart',
    preconditions: 'Logged in as standard_user, cart empty',
    steps: ['Click "Add to cart" on Sauce Labs Backpack'],
    expected: 'Cart badge shows "1" and the button changes to "Remove".',
  },
  {
    id: 'TC-16', area: 'Cart', priority: 'P1', type: 'Positive',
    title: 'Add three items and review the cart',
    preconditions: 'Logged in as standard_user, cart empty',
    steps: ['Add Backpack, Bike Light and Bolt T-Shirt', 'Open the cart'],
    expected: 'Badge shows "3"; the cart lists exactly those 3 products, each with quantity 1.',
  },
  {
    id: 'TC-17', area: 'Cart', priority: 'P2', type: 'Positive',
    title: 'Remove an item on the cart page',
    preconditions: 'Cart contains 3 items',
    steps: ['Open the cart', 'Click "Remove" on one item'],
    expected: 'That item disappears from the cart and the badge shows "2".',
  },
  {
    id: 'TC-18', area: 'Cart', priority: 'P2', type: 'Positive',
    title: 'Cart contents survive a page reload',
    preconditions: 'Cart contains 1 item',
    steps: ['Reload the page'],
    expected: 'Cart badge still shows "1".',
  },

  // ---------------- CHECKOUT ----------------
  {
    id: 'TC-19', area: 'Checkout', priority: 'P2', type: 'Negative',
    title: 'Checkout without First Name',
    preconditions: 'Cart has 1 item, on "Your Information" step',
    steps: ['Leave First Name empty, fill Last Name and Postal Code', 'Click Continue'],
    expected: 'Error "Error: First Name is required"; user stays on the same step.',
  },
  {
    id: 'TC-20', area: 'Checkout', priority: 'P2', type: 'Negative',
    title: 'Checkout without Last Name',
    preconditions: 'Cart has 1 item, on "Your Information" step',
    steps: ['Fill First Name and Postal Code, leave Last Name empty', 'Click Continue'],
    expected: 'Error "Error: Last Name is required".',
  },
  {
    id: 'TC-21', area: 'Checkout', priority: 'P2', type: 'Negative',
    title: 'Checkout without Postal Code',
    preconditions: 'Cart has 1 item, on "Your Information" step',
    steps: ['Fill First Name and Last Name, leave Postal Code empty', 'Click Continue'],
    expected: 'Error "Error: Postal Code is required".',
  },
  {
    id: 'TC-22', area: 'Checkout', priority: 'P1', type: 'Calculation',
    title: 'Order totals are calculated correctly',
    preconditions: 'Cart has 2 items, valid information entered',
    steps: ['Reach the Checkout: Overview page', 'Add up the item prices', 'Compare with Item total, Tax and Total'],
    expected: 'Item total = sum of item prices, and Total = Item total + Tax (to the cent).',
  },
  {
    id: 'TC-23', area: 'Checkout', priority: 'P1', type: 'Positive',
    title: 'Complete an order end-to-end',
    preconditions: 'Logged in as standard_user, cart empty',
    steps: ['Add 1 item', 'Cart > Checkout', 'Fill valid information > Continue', 'Click Finish'],
    expected: '"Thank you for your order!" is shown and the cart badge is gone.',
  },
  {
    id: 'TC-24', area: 'Checkout', priority: 'P3', type: 'Positive',
    title: 'Cancel on the overview page keeps the cart',
    preconditions: 'Cart has 1 item, on Checkout: Overview',
    steps: ['Click Cancel'],
    expected: 'User returns to the inventory page and the cart badge still shows "1".',
  },

  // ---------------- EDGE CASES / EXPLORATORY ----------------
  {
    id: 'TC-25', area: 'Edge case', priority: 'P2', type: 'Negative',
    title: 'Order cannot be placed with an empty cart',
    preconditions: 'Logged in as standard_user, cart empty',
    steps: ['Open the cart', 'Click Checkout', 'Fill valid information > Continue', 'Click Finish'],
    expected: 'Checkout is blocked or a warning is shown; an empty order should not be completed. (No written spec: this is the normal e-commerce expectation.)',
  },
  {
    id: 'TC-26', area: 'Edge case', priority: 'P3', type: 'Negative',
    title: 'Spaces-only values are rejected in checkout form',
    preconditions: 'Cart has 1 item, on "Your Information" step',
    steps: ['Type only spaces into First Name, Last Name and Postal Code', 'Click Continue'],
    expected: 'Fields are treated as empty and an error is shown; user does not move to the overview. (No written spec.)',
  },
  {
    id: 'TC-27', area: 'Edge case', priority: 'P2', type: 'Security (basic)',
    title: 'Script-like input in checkout form does not execute',
    preconditions: 'Cart has 1 item, on "Your Information" step',
    steps: ['First Name: <script>alert(1)</script>', 'Last Name: <img src=x onerror=alert(1)>', 'Postal Code: 12345', 'Continue > Finish'],
    expected: 'No browser alert/dialog appears at any point. (Limited check: the site never displays these values back.)',
  },

  // ---------------- CROSS-USER REGRESSION ----------------
  {
    id: 'TC-28', area: 'Cross-user', priority: 'P2', type: 'Regression',
    title: 'problem_user sees correct images and working sort',
    preconditions: 'Logged in as problem_user',
    steps: ['Check every product image is different', 'Sort by Name (Z to A)'],
    expected: 'Same as standard_user: each product has its own image, and Z to A sorting works.',
  },
  {
    id: 'TC-29', area: 'Cross-user', priority: 'P1', type: 'Regression',
    title: 'error_user can complete a purchase',
    preconditions: 'Logged in as error_user',
    steps: ['Add 1 item', 'Cart > Checkout', 'Fill valid information > Continue', 'Click Finish'],
    expected: 'Same as standard_user: "Thank you for your order!" is shown.',
  },
  {
    id: 'TC-30', area: 'Cross-user', priority: 'P3', type: 'Performance (basic)',
    title: 'performance_glitch_user login completes in reasonable time',
    preconditions: 'On the login page',
    steps: ['Log in as performance_glitch_user', 'Measure time from clicking Login until "Products" is visible'],
    expected: 'Inventory page loads within 3 seconds. (Single measurement from my connection, not a load test.)',
  },
];
