function deployProjectView() {
  
  // change header and remove subheader
  let header = document.getElementById("portfolio");   
  header.removeChild(header.children[1]);
  header.children[0].innerHTML = "Vicious Mockery";

  // create a description for the project
  let projectDescription = document.createElement("h3");
  projectDescription.innerHTML = "This project is an insult generator to accompany the spell 'Vicious Mockery' from Dungeons and Dragons 5th edition. Simply click the 'generate' button and watch those cutting words appear!";
  header.appendChild(projectDescription);

  // create space for project
  let body = document.getElementById("projects");
  body.innerHTML = "";

  // create back button that refreshes the page
  let backButtonAnchor = document.createElement("a");
  backButtonAnchor.setAttribute("href", "portfolio.html");
  backButtonAnchor.style.textDecoration = "none";
  let backButton = document.createElement("h3");
  backButton.innerHTML = "<-- Go Back";
  backButtonAnchor.appendChild(backButton);
  body.style.display = "initial";
  body.appendChild(backButtonAnchor);
}

let viciousMockery = document.getElementById("vicious-mockery");
viciousMockery.onclick = deployProjectView;