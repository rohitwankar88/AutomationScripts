# Automation Project

This project demonstrates automated web interaction using Selenium WebDriver for Chrome.

## Description

The `Automation.js` script navigates to a sample form page and interacts with a submit button, ensuring robust element handling.

## Changes Made

The code has been updated from a basic implementation to include the following improvements:

### 1. Added Waits
- **Before**: The code attempted to locate elements immediately without waiting for them to be available.
- **After**: Implemented explicit waits using `driver.wait()` with conditions like `until.elementLocated`, `until.elementIsVisible`, and `until.elementIsEnabled` to ensure elements are ready before interaction. This prevents timing-related failures.

### 2. Added XPath Logic
- **Before**: Used generic locators that might not uniquely identify the target element.
- **After**: Incorporated XPath selectors (e.g., `By.xpath("//button[normalize-space()='Submit']")`) for more precise and flexible element location, especially for elements with specific text content.

### 3. Added Catch Block
- **Before**: No error handling, which could lead to unhandled exceptions crashing the script.
- **After**: Wrapped the main logic in a `try-catch` block to gracefully handle errors, log them, and ensure the driver is properly closed in the `finally` block.

These changes make the automation more reliable, maintainable, and resilient to dynamic web page behaviors.

## Prerequisites

- Node.js installed
- Chrome browser installed
- ChromeDriver (automatically managed by the chromedriver package)

## Installation

1. Clone or download the repository.
2. Run `npm install` to install dependencies.

## Usage

Run the script with:

```bash
node Automation.js
```

The script will:
1. Launch a Chrome browser instance
2. Navigate to `http://www.example.com/form-with-submit`
3. Wait for and locate the submit button using XPath
4. Ensure the button is visible and enabled
5. Click the button
6. Log success or any errors
7. Close the browser

## Dependencies

- `selenium-webdriver`: ^4.41.0
- `chromedriver`: ^146.0.1