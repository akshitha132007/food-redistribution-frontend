function redirectUser(event) {
  event.preventDefault(); // stop page reload

  const role = document.getElementById("role").value;

  if (role === "donor") {
    window.location.href = "donor_dashboard.html";
  } 
  else if (role === "receiver") {
    window.location.href = "receiver_dashboard.html";
  } 
  else if (role === "animal") {
    window.location.href = "animal_dashboard.html";
  } 
  else if (role === "biogas") {
    window.location.href = "biogas_dashboard.html";
  } 
  else {
    alert("Please select a role");
  }
}
