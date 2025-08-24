document.getElementById("generateBtn").addEventListener("click", generateSeats);

let bookedSeats = 0;

function generateSeats() {
    const matrixInput = document.getElementById("matrix").value.trim();
    const blockedCount = parseInt(document.getElementById("blockedCount").value);
    const seatContainer = document.getElementById("seatContainer");
    const countDisplay = document.getElementById("countDisplay");

    seatContainer.innerHTML = "";
    bookedSeats = 0;
    countDisplay.textContent = "Total Booked Seats: 0";

    // Validate matrix input
    const matrixPattern = /^(\d+)\*(\d+)$/;
    const match = matrixInput.match(matrixPattern);
    if (!match) {
        alert("Matrix must be in NxM format (e.g. 5*3)");
        return;
    }

    const rows = parseInt(match[1]);
    const cols = parseInt(match[2]);
    const totalSeats = rows * cols;

    if (isNaN(blockedCount) || blockedCount < 0 || blockedCount > totalSeats) {
        alert("Invalid blocked seats count");
        return;
    }

    seatContainer.style.gridTemplateColumns = `repeat(${cols}, 40px)`; // Set grid layout

    // Create seat array
    const seats = Array.from({ length: totalSeats }, (_, index) => index);

    // Randomly select blocked seats
    const blockedSeatsSet = new Set();
    while (blockedSeatsSet.size < blockedCount) {
        const randomIndex = Math.floor(Math.random() * totalSeats);
        blockedSeatsSet.add(randomIndex);
    }

    // Render seats
    seats.forEach((seat, index) => {
        const seatDiv = document.createElement("div");
        seatDiv.classList.add("seat");

        if (blockedSeatsSet.has(index)) {
            seatDiv.classList.add("blocked");
        } else {
            seatDiv.classList.add("available");
            seatDiv.addEventListener("click", () => toggleSeat(seatDiv));
        }

        seatContainer.appendChild(seatDiv);
    });
}

function toggleSeat(seatDiv) {
    if (seatDiv.classList.contains("available")) {
        seatDiv.classList.remove("available");
        seatDiv.classList.add("booked");
        bookedSeats++;
    } else if (seatDiv.classList.contains("booked")) {
        seatDiv.classList.remove("booked");
        seatDiv.classList.add("available");
        bookedSeats--;
    }

    document.getElementById("countDisplay").textContent =
        `Total Booked Seats: ${bookedSeats}`;
}
