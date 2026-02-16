document.getElementById("techlabForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    level: document.getElementById("level").value,
    speciality: document.getElementById("speciality").value,
    contact: document.getElementById("contact").value,
    why: document.getElementById("why").value,
    problem: document.getElementById("problem").value,
    comprendre: document.querySelector('input[name="comprendre"]:checked').value,
    apprentissage: document.querySelector('input[name="apprentissage"]:checked').value,
    engagement: document.querySelector('input[name="engagement"]:checked').value,
    goal: document.getElementById("goal").value
  };

  const response = await fetch("http://localhost:3000/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const result = await response.json();
  document.getElementById("message").innerText = result.message;
});
