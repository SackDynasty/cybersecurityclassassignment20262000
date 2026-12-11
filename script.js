// NORTHSTAR DIGITAL - JAVASCRIPT
// JavaScript makes the website interactive.

// Waits until the HTML page has loaded before running the code.
// DOM (Document Object Model—the browser's live tree representation of the HTML elements on the page) is ready once DOMContentLoaded fires.
document.addEventListener("DOMContentLoaded", function () {

  // --------------------------------------------------
  // 1. MOBILE NAVIGATION MENU
  // --------------------------------------------------

  // Finds the menu button and navigation links in the HTML.
  // "const" declares a constant variable (a named container that holds a value; "const" means it won't be reassigned to a different element).
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");

  // Opens or closes the navigation menu when clicked.
  // An event listener watches for a specific user action (like a "click") and runs a function (a reusable block of instructions) in response.
  menuToggle.addEventListener("click", function () {
    // Toggles the "open" CSS class on siteNav and returns true if it is now present, or false if removed.
    const isOpen = siteNav.classList.toggle("open");

    // Updates the accessibility information for screen readers.
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Closes the menu after a visitor clicks a navigation link.
  // querySelectorAll returns a list of all matching <a> elements inside siteNav.
  const navLinks = siteNav.querySelectorAll("a");

  // Loops through each navigation link and attaches a click listener so selecting a section closes the mobile drawer.
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });


  // --------------------------------------------------
  // 2. UPDATE THE COPYRIGHT YEAR
  // --------------------------------------------------

  // Gets the current year from the visitor's computer.
  const yearElement = document.getElementById("year");

  // Displays the year automatically in the footer.
  // new Date().getFullYear() reads the current four-digit year from the visitor's device clock.
  yearElement.textContent = new Date().getFullYear();


  // --------------------------------------------------
  // 3. LOCALSTORAGE FEATURE
  // --------------------------------------------------

  // Finds the project type dropdown menu.
  const projectType = document.getElementById("projectType");

  // This is the key used to identify the saved information.
  const storageKey = "northstarPreferredService";

  // Checks whether a previous service selection was saved.
  // localStorage is browser storage that persists across page refreshes and browser restarts for this site's origin (protocol + domain + port).
  const savedService = localStorage.getItem(storageKey);

  // If a saved service exists, put it back into the dropdown.
  if (savedService !== null) {
    projectType.value = savedService;
  }

  // Watches for a visitor selecting a different service.
  projectType.addEventListener("change", function () {

    // Saves the selected service in the visitor's browser.
    // This does not send information to a server.
    localStorage.setItem(storageKey, projectType.value);

  });


  // --------------------------------------------------
  // 4. PROJECT PLANNER FORM
  // --------------------------------------------------

  // Finds the project form and the area where the result appears.
  const projectForm = document.getElementById("projectForm");
  const formResult = document.getElementById("formResult");

  // Runs when the visitor submits the project planner.
  projectForm.addEventListener("submit", function (event) {

    // Stops the browser from refreshing the page.
    // By default, submitting an HTML form reloads or navigates the page; preventDefault() keeps everything on the current page.
    event.preventDefault();

    // Gets the information entered into the form.
    // .trim() removes accidental leading or trailing spaces around the typed text.
    const visitorName = document.getElementById("visitorName").value.trim();
    const visitorEmail = document.getElementById("visitorEmail").value.trim();
    const selectedProject = projectType.value;
    const projectNotes = document.getElementById("projectNotes").value.trim();

    // Checks that the required information has been provided.
    // The "!" operator means "not," so if any required field is empty, "return" stops the function early.
    if (!visitorName || !visitorEmail || !selectedProject) {
      return;
    }

    // Creates a heading for the project summary.
    // Using textContent (rather than innerHTML) safely inserts plain text without interpreting HTML tags.
    const heading = document.createElement("h3");
    heading.textContent = "Your Project Summary";

    // Creates separate paragraphs for the submitted information.
    const nameLine = document.createElement("p");
    nameLine.textContent = "Name: " + visitorName;

    const emailLine = document.createElement("p");
    emailLine.textContent = "Email: " + visitorEmail;

    const projectLine = document.createElement("p");
    projectLine.textContent = "Service: " + selectedProject;

    const notesLine = document.createElement("p");
    notesLine.textContent = "Project notes: " + (projectNotes || "None provided");

    // Removes any previous result from the page.
    formResult.replaceChildren();

    // Adds the new summary to the results area.
    formResult.append(
      heading,
      nameLine,
      emailLine,
      projectLine,
      notesLine
    );

    // Makes the previously hidden result visible.
    formResult.hidden = false;

    // Moves the visitor's screen down to the finished summary.
    formResult.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  });

});
