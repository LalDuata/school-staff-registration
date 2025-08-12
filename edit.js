document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const editForm = document.getElementById('editForm');
    const saveBtn = document.getElementById('saveBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    
    // Get staff index from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const staffIndex = urlParams.get('index');
    
    // Initialize data storage
    let staffData = JSON.parse(localStorage.getItem('staffData')) || [];
    
    // Load staff data into form
    if (staffIndex !== null && staffData[staffIndex]) {
        loadStaffData(staffIndex);
    } else {
        // Redirect back to main page if no valid index
        alert('No valid staff record found.');
        window.location.href = 'index.html';
    }
    
    // Event Listeners
    saveBtn.addEventListener('click', saveChanges);
    cancelBtn.addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
    // Functions
    function loadStaffData(index) {
        const staffMember = staffData[index];
        
        // Populate form with data
        for (const key in staffMember) {
            const input = document.getElementById(key);
            if (input) {
                // For select elements, we need to set the selected option
                if (input.tagName === 'SELECT') {
                    // Find and select the matching option
                    for (let i = 0; i < input.options.length; i++) {
                        if (input.options[i].value === staffMember[key]) {
                            input.options[i].selected = true;
                            break;
                        }
                    }
                } else {
                    // For other input types
                    input.value = staffMember[key];
                }
            }
        }
    }
    
    function saveChanges() {
        // Get form data
        const formData = new FormData(editForm);
        const updatedStaffMember = {};
        
        // Convert FormData to object
        for (const [key, value] of formData.entries()) {
            updatedStaffMember[key] = value;
        }
        
        // Update data array
        staffData[staffIndex] = updatedStaffMember;
        
        // Save to localStorage
        localStorage.setItem('staffData', JSON.stringify(staffData));
        
        // Redirect back to main page
        alert('Staff record updated successfully!');
        window.location.href = 'index.html';
    }
});