// TASKS:
// 1. When the "Add Student" button is clicked:
//    a. Get values from the input fields (name, age, grades).
//    b. Validate the inputs (non empty, numeric grades).
//    c. Calculate average grade and determine pass/fail status.
//    d. Store the student data in an array.
//    e. Display the list of all students.
//    f. Reset the form inputs.

// You can follow the skeleton below:

// Step 0: Create an empty array to store student objects
const students = [];

// Step 1: Add event listener to the Add Student button
document.getElementById("addBtn").addEventListener("click", function () {
  // Step 2: Get values from input fields
  const name = document.getElementById(`studentName`); // TODO: get value of #studentName and trim it
  const age = document.getElementById(`age`); // TODO: get value of #age and trim it
  const gradesText =  document.getElementById(`grades`); // TODO: get value of #grades and trim it

  // Step 3: Validate inputs
  // - Check if any field is empty, if so alert and return
  if (!name || !age || !gradestext);
  // - Parse grades string into an array of numbers
 let grades = gradesText.split(',').map( function changetonumber(grade) {
return Number(grade)
 });
  // - Check if all grades are valid numbers
if (grades > 100 || grades < 0 ) {
  alert("gradws must be between 0 and100")
}
  // Step 4: Calculate average grade
  // - Use reduce to sum grades and divide by number of grades
  let average = grades.reduce(function sum ( ))
  // Step 5: Determine pass/fail based on average

  // Step 6: Create student object and push to students array

  // Step 7: Call function to display students list

  // Step 8: Reset the form inputs
});

// Step 9: Function to display students list in the #studentsList container
function displayStudents() {
  const container = document.getElementById("studentsList");

  // Clear existing content and add heading
  container.innerHTML = "<h3>Student List</h3>";

  // Loop over students array and add student info blocks
  students.forEach((student, index) => {
    // TODO: Add HTML content for each student including:
    // - Index + 1 and name
    // - Age
    // - Average grade
    // - Pass/Fail with color styling
  });
}
