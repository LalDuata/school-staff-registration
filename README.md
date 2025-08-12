# School Staff Registration Application

## Overview
This is a simple web application that allows users to register school staff members with various details. The application provides a form with dropdown menus for gender, designation, status, subject taught, and management fields. After registration, the data is displayed in a table where users can edit or delete entries.

## Features
- User-friendly registration form with dropdown menus
- Data persistence using browser's localStorage
- View all registered staff in a table format
- Edit existing staff information
- Export all staff data to Excel file
- Responsive design for various screen sizes

## How to Use

### Running the Application
1. Simply open the `index.html` file in any modern web browser.

### Registration Process
1. Fill out all the required fields in the registration form.
2. Click the "Register" button to add the staff member.
3. The new entry will appear in the table below the form.

### Editing a Record
1. Click the "Edit" button next to the record you want to modify.
2. The form will be populated with the selected record's data.
3. Click the "Edit" button in the form to enable editing.
4. Make your changes to the data.
5. Click the "Save" button to update the record.

### Exporting Data to Excel
1. Click the "Export to Excel" button above the staff table.
2. The browser will download an Excel file containing all registered staff data.
3. The Excel file will be named "School_Staff_Data.xlsx".

## Technical Details
- Built with vanilla HTML, CSS, and JavaScript
- Uses localStorage for data persistence
- Uses SheetJS library for Excel file generation
- Date fields are formatted as DD MM YYYY in the Excel export

## Browser Compatibility
This application works on all modern browsers that support ES6 JavaScript features and localStorage, including:
- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari

## Notes
- Data is stored locally in the browser and will persist between sessions
- Clearing browser data will remove all stored staff information