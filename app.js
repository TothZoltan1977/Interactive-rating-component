"use strict";

const buttons = document.querySelectorAll(".button-flex button");
const submit = document.getElementById("submit");
const card = document.getElementById("card");

let rating = null;

// rating kiválasztás
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));

    btn.classList.add("active");
    rating = btn.textContent;
  });
});

// submit
submit.addEventListener("click", () => {
  if (!rating) {
    alert("Please select a rating first!");
    return;
  }

  card.classList.add("thankyou");

  card.innerHTML = `
        <img src="images/illustration-thank-you.svg" style="margin:auto;display:block">

        <div class="message">
            You selected ${rating} out of 5
        </div>

        <h1>Thank You</h1>

        <p>
        We appreciate you taking the time to give a rating.
        If you ever need more support, don’t hesitate to get in touch!
        </p>
    `;
});
