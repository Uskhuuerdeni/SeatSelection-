const seats = document.querySelector("#seats");
const countText = document.querySelector("#count");

let count = 0;

for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 5; j++) {
    let seat = document.createElement("div");
    seat.classList.add("seat");

    let btn = document.createElement("button");
    btn.textContent = i + "-" + j;
    btn.classList.add("seat-btn");

    seat.appendChild(btn);
    seats.appendChild(seat);

    btn.addEventListener("click", function () {
      btn.classList.toggle("selected");

      if (btn.classList.contains("selected")) {
        count++;
      } else {
        count--;
      }

      countText.textContent = count;
    });
  }
}
