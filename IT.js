// Show section function
function showSection(id) {
  const sections = ['home', 'services', 'about', 'contact'];
  sections.forEach(sec => {
    document.getElementById(sec).style.display = (sec === id) ? 'block' : ((sec==='home'||sec==='services')?'block':'none');
  });
  document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

// Services click function
function showDetails(title, info) {
  document.getElementById('serviceDetails').innerText = title + ": " + info;
}

// Load saved data
const dataTable = document.getElementById('dataTable');
let savedData = JSON.parse(localStorage.getItem('contactData')) || [];

function displayData() {
  dataTable.innerHTML = '<tr><th>Name</th><th>Phone</th><th>Subject</th><th>Action</th></tr>';
  savedData.forEach((item, index) => {
    let row = dataTable.insertRow();
    row.insertCell(0).innerText = item.name;
    row.insertCell(1).innerText = item.phone;
    row.insertCell(2).innerText = item.subject;

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "red";
    deleteBtn.style.color = "white";
    deleteBtn.style.border = "none";
    deleteBtn.style.padding = "5px 10px";
    deleteBtn.style.cursor = "pointer";

    deleteBtn.onclick = function() {
      savedData.splice(index, 1); // remove from array
      localStorage.setItem('contactData', JSON.stringify(savedData)); // update localStorage
      displayData(); // refresh table
    };

    row.insertCell(3).appendChild(deleteBtn);
  });
}
displayData();

// Form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const subject = document.getElementById('subject').value;
  const feedback = document.getElementById('feedback');

  // Validation
  if(name.length === 0 || name.length > 12) {
    feedback.innerText = "Name must be 1-12 characters!";
    feedback.className = 'error';
    return;
  }
  if(!/^\d{10}$/.test(phone)) {
    feedback.innerText = "Phone must be exactly 10 digits!";
    feedback.className = 'error';
    return;
  }
  if(subject === "") {
    feedback.innerText = "Please select a subject!";
    feedback.className = 'error';
    return;
  }

  // Save data
  savedData.push({name, phone, subject});
  localStorage.setItem('contactData', JSON.stringify(savedData));

  // Update table
  displayData();

  // Clear form
  document.getElementById('contactForm').reset();
  feedback.innerText = "Data submitted successfully!";
  feedback.className = 'feedback';
});