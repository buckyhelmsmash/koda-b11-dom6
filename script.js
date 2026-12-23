const input = document.getElementById("password");
const toggle = document.getElementById("toggle-password");

toggle.addEventListener("click", (e) => {
  const isHidden = input.type === "password";
  input.type = isHidden ? "text" : "password";

  const icon = e.currentTarget.querySelector("img");
  icon.src = isHidden ? "eye.svg" : "eye-off.svg";
});
