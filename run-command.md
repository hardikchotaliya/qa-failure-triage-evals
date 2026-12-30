# Run commands

- `npx playwright test --headed` - Runs all tests with the browser visible, so you can watch them (without `--headed` it runs hidden).
- `npx playwright test --reporter=line` - Runs all tests with short, one-line progress in the terminal; only failures are printed in full (does not update the HTML report).
- `npx playwright show-report` - Opens the HTML report of the last test run at http://localhost:9323 (press Ctrl+C to stop it).
