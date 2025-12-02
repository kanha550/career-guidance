function suggestCareer() {
  let marks10 = parseInt(document.getElementById("marks10").value);
  let marks12 = parseInt(document.getElementById("marks12").value);
  let subject = document.getElementById("subject").value;

  let suggestion = "";

  if (!marks10 || !marks12 || !subject) {
    alert("⚠️ Please fill all fields before continuing.");
    return;
  }

  if (subject === "science") {
    suggestion = (marks12 >= 80) 
      ? "You can go for Engineering, Medical, or Research." 
      : "You can try B.Sc., Nursing, or Technical Diploma courses.";
  } 
  else if (subject === "commerce") {
    suggestion = (marks12 >= 75) 
      ? "You can pursue CA, CS, or B.Com (Hons)." 
      : "You can go for BBA, B.Com, or Banking-related fields.";
  } 
  else if (subject === "arts") {
    suggestion = "You can explore Journalism, Law, Literature, or Civil Services.";
  }
  else if (subject === "computer") {
    suggestion = (marks12 >= 70) 
      ? "You can pursue B.Tech in CSE, BCA, or Software Development." 
      : "You can start with Diploma in IT, Web Development, or Graphic Design.";
  }

  // Save result in localStorage
  localStorage.setItem("careerSuggestion", suggestion);

  // Redirect to result page
  window.location.href = "result.html";
}
