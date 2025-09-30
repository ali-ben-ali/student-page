// TASKS:
// 1. Get the username and password input values.
// 2. Compare them with the hardcoded user credentials.
// 3. If match, redirect to student.html page.
// 4. If not, show an alert with an error message.

// You can complete the function below:

function handleLogin() {
  // Step 1: Get username and password from input fields
  const username = document.getElementById('username'); // TODO: Get value from #username input and trim it
  const password = document.getElementById('password'); // TODO: Get value from #password input

  // Step 2: Define the correct username and password
  const user = {
    username: 'ali',
    password: '789',
  };

  // Step 3: Check if entered username and password match
  if ( username === user.username && password ===  user.password /* TODO: condition to check username and password */ ) {
    // Step 4: Redirect to student.html
     window.location.href = 'student.html';
    
  } else {
    // Step 5: Show alert for wrong credentials
     alert('Incorrect username or password.');
  }
}


