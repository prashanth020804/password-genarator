// Select elements
const passwordBox = document.getElementById("password");
const lengthBox = document.getElementById("length");
const lowercase = document.getElementById("lowercase");
const uppercase = document.getElementById("uppercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");
const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

// Character sets
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

// Generate Password
function generatePassword() {
  let length = parseInt(lengthBox.value);
  let chars = "";

  if (lowercase.checked) chars += lowerChars;
  if (uppercase.checked) chars += upperChars;
  if (numbers.checked) chars += numberChars;
  if (symbols.checked) chars += symbolChars;

  if (chars === "") {
    alert("⚠ Please select at least one option!");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  passwordBox.value = password;
}

// Copy Password
function copyPassword() {
  if (passwordBox.value === "") {
    alert("⚠ No password to copy!");
    return;
  }
  navigator.clipboard.writeText(passwordBox.value);
  alert("✅ Password copied to clipboard!");
}

// Event listeners
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);
