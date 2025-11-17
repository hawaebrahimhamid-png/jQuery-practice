// 1.1 Select the element with an id of "sample1".
// 1.2 Print the element itself on the console upon page refresh.
// 1.3 Print the content of the element on the console upon page refresh.

let element = document.getElementById("sample1");
console.log(element);
console.log(element.textContent);

// 2.1 Select the element with an ID of "techCompanies" and display it on your
// console. (Do not use "querySelector" for this question)
let el = document.getElementById("techCompanies");
console.log(el);
// Use "querySelector" to select the element with an ID of "techCompanies"
// and display it on your console.
let ell = document.querySelector("#techCompanies");
console.log(ell);
// How many tech companies are listed under the ul element with an id of
// "techCompanies"? Use "querySelectorAll" to count the total.
let companies = document.querySelectorAll("#techCompanies li");
console.log(companies.length);
// Select all elements with a class name of "red" and display them on the
// console. Use both "querySelectorAll" and "getElementByClass"
let ell1 = document.getElementsByClassName("red");
console.log(ell1);

let ell2 = document.querySelectorAll(".red");
console.log(ell2);
// Create a new li HTML element with a content of "Facebook" and display it
// on console
let newLi = document.createElement("li");
newLi.textContent = "facebook";
console.log(newLi);
//Give the newly created element a class of "blue" using JavaScript
newLi.classList.add("blue");
// Append the newly created element next to the the "Sony" li element
document.getElementById("techCompanies").appendChild(newLi);

// How many of the tech companies are labeled blue? Find the result
// using JavaScript and display the result inside the "blueCompanies" div.
let techCompanies = document.querySelectorAll(".blue");
console.log(techCompanies);

// Question 3:
// Change the background color of the page to light-blue (#99ecff) when clicked on the text
// that says "Yes". If there is a background color set already, change it to none when clicked
// on "No"

let yesbtn = document.getElementById("yes");
let nobtn = document.getElementById("no");

yesbtn.onclick = function () {
  document.body.style.backgroundColor = "#99ecff";
};
nobtn.onclick = function () {
  document.body.style.backgroundColor = "";
};
//qu-4
// A form with two text fields is provided under the section which says "For question 4".
// Write a JavaScript code which takes the values of the two fields, checks if they are
// number values and calculate the sum of the two numbers.
// 1. Display the result on the console
// 2. Display the result underneath the form
// 3.
// If any of the numbers provided is not a number, display a message that says
// "Please enter numerical values only" underneath the form

let form = document.getElementById("adder");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  let firstvalue = document.querySelector('input[name="first-value"]').value;
  let secondvalue = document.querySelector('input[name="second-value"]').value;

  let num1 = parseFloat(firstvalue);
  let num2 = parseFloat(secondvalue);
  let resultDiv = document.getElementById("sum");
  if (isNaN(num1) || isNaN(num2)) {
    resultDiv.textContent = "please enter numerical values only";
    console.log("please enter numerical values only");
    return;
  }
  let sum = num1 + num2;
  let avg = sum / 2;
  console.log("sum:", sum, "average:", avg);
  resultDiv.textContent = "sum: " + sum + "|average:" + avg;
});
