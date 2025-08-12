document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const registrationForm = document.getElementById('registrationForm');
    const staffTable = document.getElementById('staffTable').getElementsByTagName('tbody')[0];
    const submitBtn = document.getElementById('submitBtn');
    const resetBtn = document.getElementById('resetBtn');
    const exportExcelBtn = document.getElementById('exportExcelBtn');
    const slNoInput = document.getElementById('slNo');
    
    // Initialize data storage
    let staffData = JSON.parse(localStorage.getItem('staffData')) || [];
    let currentEditIndex = -1;
    
    // Initialize serial number
    updateSerialNumber();
    
    // Load existing data
    loadTableData();
    
    // Event Listeners
    registrationForm.addEventListener('submit', handleFormSubmit);
    resetBtn.addEventListener('click', resetForm);
    exportExcelBtn.addEventListener('click', exportToExcel);
    
    // Functions
    function updateSerialNumber() {
        slNoInput.value = staffData.length + 1;
    }
    
    function handleFormSubmit(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(registrationForm);
        const staffMember = {};
        
        // Convert FormData to object
        for (const [key, value] of formData.entries()) {
            staffMember[key] = value;
        }
        
        // Add to data array
        staffData.push(staffMember);
        
        // Save to localStorage
        localStorage.setItem('staffData', JSON.stringify(staffData));
        
        // Add to table
        addRowToTable(staffMember, staffData.length - 1);
        
        // Reset form
        registrationForm.reset();
        updateSerialNumber();
    }
    
    function loadTableData() {
        // Clear existing table data
        staffTable.innerHTML = '';
        
        // Add each staff member to table
        staffData.forEach((staffMember, index) => {
            addRowToTable(staffMember, index);
        });
    }
    
    function addRowToTable(staffMember, index) {
        const row = staffTable.insertRow();
        
        // Add cells for each field
        const fields = [
            'slNo', 'employee', 'gender', 'father', 'address', 'designation', 
            'mobile', 'status', 'qualification', 'subject', 'dob', 'school', 
            'workAddress', 'management', 'appointmentDate', 'joiningDate', 'post', 'remarks'
        ];
        
        fields.forEach(field => {
            const cell = row.insertCell();
            
            // Format dates to DD MM YYYY
            if (field === 'dob' || field === 'appointmentDate' || field === 'joiningDate' || field === 'post') {
                if (staffMember[field] && staffMember[field].includes('-')) {
                    const date = new Date(staffMember[field]);
                    if (!isNaN(date.getTime())) {
                        const day = date.getDate().toString().padStart(2, '0');
                        const month = (date.getMonth() + 1).toString().padStart(2, '0');
                        const year = date.getFullYear();
                        cell.textContent = `${day} ${month} ${year}`;
                    } else {
                        cell.textContent = staffMember[field];
                    }
                } else {
                    cell.textContent = staffMember[field];
                }
            } else {
                cell.textContent = staffMember[field];
            }
        });
        
        // Add action buttons
        const actionsCell = row.insertCell();
        
        // Edit button
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.className = 'action-btn edit-btn';
        editButton.addEventListener('click', () => selectRowForEdit(index));
        actionsCell.appendChild(editButton);
    }
    
    function selectRowForEdit(index) {
        // Redirect to edit page with staff index as parameter
        window.location.href = `edit.html?index=${index}`;
    }
    
    // Note: Edit functionality moved to edit.js
    
    function deleteRow(index) {
        if (confirm('Are you sure you want to delete this record?')) {
            // Remove from data array
            staffData.splice(index, 1);
            
            // Save to localStorage
            localStorage.setItem('staffData', JSON.stringify(staffData));
            
            // Reload table
            loadTableData();
            
            // Update serial number
            updateSerialNumber();
        }
    }
    
    function resetForm() {
        // Reset form
        registrationForm.reset();
        
        // Reset current edit index
        currentEditIndex = -1;
        
        // Update button states
        submitBtn.disabled = false;
        
        // Update serial number
        updateSerialNumber();
    }
    
    function exportToExcel() {
        // Check if there's data to export
        if (staffData.length === 0) {
            alert('No data to export. Please register staff members first.');
            return;
        }
        
        // Create a new workbook
        const wb = XLSX.utils.book_new();
        
        // Format data for Excel
        const excelData = staffData.map((staff, index) => {
            // Create a copy of the staff object to avoid modifying the original
            const formattedStaff = { ...staff };
            
            // Format dates to DD MM YYYY
            ['dob', 'appointmentDate', 'joiningDate', 'post'].forEach(dateField => {
                if (formattedStaff[dateField] && formattedStaff[dateField].includes('-')) {
                    const date = new Date(formattedStaff[dateField]);
                    if (!isNaN(date.getTime())) {
                        const day = date.getDate().toString().padStart(2, '0');
                        const month = (date.getMonth() + 1).toString().padStart(2, '0');
                        const year = date.getFullYear();
                        formattedStaff[dateField] = `${day} ${month} ${year}`;
                    }
                }
            });
            
            return formattedStaff;
        });
        
        // Create worksheet from data
        const ws = XLSX.utils.json_to_sheet(excelData);
        
        // Add worksheet to workbook
        XLSX.utils.book_append_sheet(wb, ws, 'Staff Data');
        
        // Generate Excel file and trigger download
        XLSX.writeFile(wb, 'School_Staff_Data.xlsx');
    }
});