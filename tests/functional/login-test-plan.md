# CURA Login Test Plan

## Application Overview

Validate login to the CURA Healthcare Service demo using the published demo account and verify that incorrect or missing credentials are rejected with the expected message. Each scenario starts from a fresh browser state and opens the login form via Make Appointment or the Login navigation link. Demo credentials shown by the application: username `John Doe`, password `ThisIsNotAPassword`.

## Test Scenarios

### 1. Login

**Seed:** `seed.spec.ts`

#### 1.1. Successful login with valid demo credentials

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Open https://katalon-demo-cura.herokuapp.com/ in a fresh browser context.
    - expect: The page title is CURA Healthcare Service.
  2. Select Make Appointment to open the login form.
    - expect: The login form is shown with Username and Password fields and a Login button.
  3. Enter username John Doe and password ThisIsNotAPassword, then select Login.
    - expect: Login succeeds and the browser navigates to the appointment page with #appointment in the URL.
    - expect: The Make Appointment form is visible and the authenticated navigation includes History, Profile, and Logout.

#### 1.2. Reject an unknown username with the valid demo password

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Open the application in a fresh browser context and navigate to the login form using Make Appointment.
    - expect: The login form is displayed.
  2. Enter username John Smith and password ThisIsNotAPassword, then select Login.
    - expect: Login remains unsuccessful and the login page is displayed.
    - expect: The message 'Login failed! Please ensure the username and password are valid.' is visible.
    - expect: The authenticated appointment form and Logout navigation are not shown.

#### 1.3. Reject a valid username with an incorrect password

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Open the application in a fresh browser context and navigate to the login form.
    - expect: The login form is displayed.
  2. Enter username John Doe and an incorrect password, then select Login.
    - expect: Login remains unsuccessful and the login page is displayed.
    - expect: The message 'Login failed! Please ensure the username and password are valid.' is visible.
    - expect: The authenticated appointment form and Logout navigation are not shown.

#### 1.4. Reject when both credential fields are blank

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Open the application in a fresh browser context and navigate to the login form.
    - expect: The login form is displayed and both credential fields are empty.
  2. Leave Username and Password blank, then select Login.
    - expect: Login remains unsuccessful and the login page is displayed.
    - expect: The message 'Login failed! Please ensure the username and password are valid.' is visible.
    - expect: The authenticated appointment form and Logout navigation are not shown.

#### 1.5. Reject a valid username when the password is missing

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Open the application in a fresh browser context and navigate to the login form.
    - expect: The login form is displayed.
  2. Enter username John Doe, leave Password blank, and select Login.
    - expect: Login remains unsuccessful and the login page is displayed.
    - expect: The message 'Login failed! Please ensure the username and password are valid.' is visible.

#### 1.6. Reject a valid password when the username is missing

**File:** `tests/functional/login.spec.ts`

**Steps:**
  1. Open the application in a fresh browser context and navigate to the login form.
    - expect: The login form is displayed.
  2. Leave Username blank, enter password ThisIsNotAPassword, and select Login.
    - expect: Login remains unsuccessful and the login page is displayed.
    - expect: The message 'Login failed! Please ensure the username and password are valid.' is visible.
