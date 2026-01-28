const boxes = document.querySelectorAll(".box");
const total = document.getElementById("total");

const prices = {
  1: 195,
  2: 345,
  3: 528
};

boxes.forEach(box => {
  box.addEventListener("click", () => {

    
    boxes.forEach(b => b.classList.remove("active"));

    box.classList.add("active");

    box.querySelector("input").checked = true;

   
    const value = box.getAttribute("data-value");
    total.innerText = `Total : DKK ${prices[value]}.00`;
  });
});