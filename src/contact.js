const form = document.getElementById("form");
const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");
const bar2 = document.getElementById("bar2");
const stepLabel = document.getElementById("stepLabel");
const statusText = document.getElementById("status");
const sendButton = document.getElementById("send");

// Switch between step 1 and step 2
function showStep(number) {
  step1.hidden = number !== 1;
  step2.hidden = number !== 2;
  bar2.classList.toggle("on", number === 2);
  stepLabel.textContent = number === 1 ? "Step 1 of 2: About you" : "Step 2 of 2: Your message";
}

// Go on only if every step 1 field is valid
function goNext() {
  const fields = step1.querySelectorAll("input, select");
  for (const field of fields) {
    if (!field.reportValidity()) return;
  }
  statusText.textContent = "";
  showStep(2);
}

document.getElementById("next").addEventListener("click", goNext);
document.getElementById("back").addEventListener("click", () => showStep(1));

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stay on this page

  // Pressing Enter on step 1 should move to step 2
  if (!step1.hidden) {
    goNext();
    return;
  }

  if (!form.message.value.trim()) {
    statusText.textContent = "Please write your message.";
    return;
  }

  sendButton.disabled = true;
  statusText.textContent = "Sending...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("Not sent");
    form.reset();
    showStep(1);
    statusText.textContent = "Message sent. Thank you!";
  } catch (error) {
    statusText.textContent = "Message not sent. Check your internet and try again.";
  }
  sendButton.disabled = false;
});