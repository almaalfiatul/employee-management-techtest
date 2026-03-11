# EmployeeManagement

This project was generated with Angular CLI version 17.3.17.

## Firebase Integration

This project uses Firebase for authentication and data storage.

## Login Credentials (Testing Purpose)

Email: [admin@tes.com](mailto:admin@tes.com)
Password: admin123

Before running the project, make sure your Firebase configuration is set properly in the `src/environments/environment.ts` file.

---

# Implemented Features

The following requirements have been successfully implemented in this project:

## 1. Login Page

* Login page with **username and password input fields**.
* Login validation implemented (for functional demonstration using **hardcoded credentials**).
* Navigation to the main application page after successful login.
* Form validation to ensure username and password are filled before login.

## 2. Employee List Page

* Displays **100+ dummy employee data**.
* Table features:

  * **Pagination**
  * **Sorting**
  * **Searching with at least 2 parameters using AND rule**
* Ability to **select the number of rows per page**.
* **Add Employee button** that navigates to the Add Employee Page.
* **Action column** containing:

  * Edit button → shows **yellow notification**
  * Delete button → shows **red notification**

## 3. Add Employee Page

* Form to add a new employee with all fields **mandatory**.
* **Birth Date input** uses a **date picker** with validation so the date **cannot exceed today**.
* **Email field** includes email format validation.
* **Basic Salary field** accepts **numeric input only**.
* **Group field** uses a **dropdown with search functionality**.
* Dropdown contains **10 dummy group names**.
* Buttons:

  * **Save** → saves employee data
  * **Cancel** → navigates back to Employee List Page.

## 4. Employee Detail Page

* Displays **detailed information of a selected employee**.
* Data formatting applied:

  * Example: **Basic Salary displayed as currency format (Rp. xx.xxx,xx)**.
* **OK button** navigates back to the Employee List Page.
* Previous **search state is preserved** when returning to the Employee List Page.

---

## Development Server

Run:

ng serve

Navigate to:

http://localhost:4200/

The application will automatically reload if you change any of the source files.

---

## Build

Run:

ng build

Build artifacts will be stored in the `dist/` directory.