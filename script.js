const chessboard = document.getElementById("chessboard");

// Step 1: Generate the 64 squares
for (let row = 0; row < 8; row++) {
  for (let col = 0; col < 8; col++) {
    const square = document.createElement("div");
    square.classList.add("square");

    // Alternate colors
    if ((row + col) % 2 === 0) {
      square.classList.add("light");
    } else {
      square.classList.add("dark");
    }

    chessboard.appendChild(square);
  }
}

// Step 2: Place white pieces (bottom two rows)
chessboard.children[0].textContent = String.fromCodePoint(0x2656); // rook
chessboard.children[1].textContent = String.fromCodePoint(0x2658); // knight
chessboard.children[2].textContent = String.fromCodePoint(0x2657); // bishop
chessboard.children[3].textContent = String.fromCodePoint(0x2655); // queen
chessboard.children[4].textContent = String.fromCodePoint(0x2654); // king
chessboard.children[5].textContent = String.fromCodePoint(0x2657); // bishop
chessboard.children[6].textContent = String.fromCodePoint(0x2658); // knight
chessboard.children[7].textContent = String.fromCodePoint(0x2656); // rook

for (let i = 8; i < 16; i++) {
  chessboard.children[i].textContent = String.fromCodePoint(0x2659); // pawns
}

// Step 3: Place black pieces (top two rows)
chessboard.children[56].textContent = String.fromCodePoint(0x265C); // rook
chessboard.children[57].textContent = String.fromCodePoint(0x265E); // knight
chessboard.children[58].textContent = String.fromCodePoint(0x265D); // bishop
chessboard.children[59].textContent = String.fromCodePoint(0x265B); // queen
chessboard.children[60].textContent = String.fromCodePoint(0x265A); // king
chessboard.children[61].textContent = String.fromCodePoint(0x265D); // bishop
chessboard.children[62].textContent = String.fromCodePoint(0x265E); // knight
chessboard.children[63].textContent = String.fromCodePoint(0x265C); // rook

for (let i = 48; i < 56; i++) {
  chessboard.children[i].textContent = String.fromCodePoint(0x265F); // pawns
}

// Step 4: Style the pieces so they’re centered
for (let i = 0; i < 64; i++) {
  const square = chessboard.children[i];
  square.style.fontSize = "40px";
  square.style.textAlign = "center";
  square.style.lineHeight = "60px";
}