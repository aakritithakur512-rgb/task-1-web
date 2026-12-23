
const loginModal = document.createElement("div");
loginModal.classList.add("modal");

document.getElementById("container").append(loginModal);

// Create close button
const closeBtn = document.createElement("span");
closeBtn.classList.add("close");
closeBtn.textContent = "×";

loginModal.append(closeBtn);

// Add heading
const title = document.createElement("h2");
title.textContent = "Login Page";

loginModal.append(title);

// Username field
const userInput = document.createElement("input");
userInput.type = "text";
userInput.placeholder = "Enter Username";

loginModal.append(userInput);

// Password field
const passInput = document.createElement("input");
passInput.type = "password";
passInput.placeholder = "Enter Password";

loginModal.append(passInput);

// Submit button
const submitBtn = document.createElement("button");
submitBtn.classList.add("submit");
submitBtn.textContent = "Submit";

loginModal.append(submitBtn);

// Close modal when clicking the cross
closeBtn.onclick = () => {
    loginModal.remove();
};

// Remove modal after clicking submit
submitBtn.onclick = () => {
    loginModal.remove();
};
