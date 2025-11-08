/*
  Number Grid Generator for Adobe Illustrator
  --------------------------------------------
  Creates a grid of sequential numbers (e.g. 1–100)
  Ideal for numbering stickers, labels, or tickets.

  Author: ChatGPT (customized by Samuel Otieno)
*/

var doc = app.activeDocument;

// === USER SETTINGS ===
var startNumber = 1;     // starting number
var endNumber = 100;     // ending number
var fontSize = 12;       // text size in points
var columns = 10;        // how many numbers per row
var xStart = 100;        // X start position
var yStart = 800;        // Y start position
var xSpacing = 60;       // horizontal distance between numbers
var ySpacing = 40;       // vertical distance between rows

// === GENERATE GRID ===
var count = 0;
for (var i = startNumber; i <= endNumber; i++) {
    var col = count % columns;
    var row = Math.floor(count / columns);
    var num = doc.textFrames.add();
    num.contents = i.toString();
    num.textRange.characterAttributes.size = fontSize;
    num.left = xStart + (col * xSpacing);
    num.top = yStart - (row * ySpacing);
    count++;
}

alert("✅ Number grid from " + startNumber + " to " + endNumber + " created!");
