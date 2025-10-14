"use strict";

function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min)) + min;
}

let fgCanvasElement = document.querySelector("#foreground");
let bgCanvasElement = document.querySelector("#background");
let kowalskiCanvasElement = document.querySelector("#kowalskiground");

let fgCanvasCtx = fgCanvasElement.getContext('2d', { willReadFrequently: true });
let bgCanvasCtx = bgCanvasElement.getContext('2d', { willReadFrequently: true });
let kowalskiCanvasCtx = kowalskiCanvasElement.getContext('2d', { willReadFrequently: true });

function fullSizeCanvas(canvas) {
    // canvas.width = window.innerHeight - 2; // -2 accounts for the border
    canvas.width = window.innerWidth - 2; // -2 accounts for the border
    canvas.height = window.innerHeight - 2;
}
[fgCanvasElement, bgCanvasElement, kowalskiCanvasElement].map(fullSizeCanvas);

function drawHexagon(ctx, x, y, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius * Math.cos(0), y + radius * Math.sin(0));

    for (let side = 0; side < 7; side++) {
        ctx.lineTo(
            x + radius * Math.cos(side * 2 * Math.PI / 6),
            y + radius * Math.sin(side * 2 * Math.PI / 6));
    }
    fgCanvasCtx.fillStyle = "#171717";
    ctx.fill();
    ctx.closePath();
    // highlight 
    ctx.beginPath();
    ctx.moveTo(x - radius * Math.cos(0), y - radius * Math.sin(0));

    for (let side = 3; side < 6; side++) {
        ctx.lineTo(
            x + radius * Math.cos(side * 2 * Math.PI / 6),
            y + radius * Math.sin(side * 2 * Math.PI / 6));
    }
    ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
    ctx.stroke();
    ctx.closePath();
    // shadow 
    ctx.beginPath();
    ctx.moveTo(x + radius * Math.cos(0), y + radius * Math.sin(0));

    for (let side = 0; side < 2; side++) {
        ctx.lineTo(
            x + radius * Math.cos(side * 2 * Math.PI / 6),
            y + radius * Math.sin(side * 2 * Math.PI / 6));
    }
    ctx.strokeStyle = "rgba(0, 0, 0, 0.5)";
    ctx.stroke();
    ctx.closePath();
}



function drawPattern(canvas) {
    let ctx = canvas.getContext('2d');
    let {
        width,
        height
    } = canvas.getBoundingClientRect();
    let space = 4;
    let radius = 30;
    let hSpace = space * Math.sqrt(3) / 2
    let hRadius = radius * Math.sqrt(3) / 2
    let size = radius * 2;
    let fullSize = space + size;

    let xSpace = size + radius + hSpace * 2;
    let ySpace = hRadius * 2 + space;

    // let col = Math.ceil(width / (space + size));
    // let rows = Math.ceil(height / (space + size));
    for (let x = 0; x <= width + fullSize; x += xSpace) {
        for (let y = 0; y <= height + fullSize; y += ySpace) {
            drawHexagon(ctx, x, y, radius);
        }
    }
    for (let x = (xSpace) / 2; x <= width + fullSize; x += xSpace) {
        for (let y = hRadius + space / 2; y <= height + fullSize; y += ySpace) {
            drawHexagon(ctx, x, y, radius);
        }
    }
}

let tiem = 0;

drawPattern(fgCanvasElement);

let COLORS = [
    "rgba(49, 133, 252, 0.3)", // Azul
    "rgba(218, 65, 103, 0.3)", // Rosa
    "rgba(249, 220, 92, 0.3)"  // Amarillo
]
let COLOR = COLORS[0];
let LAST_COLOR ="rgba(102, 255, 51, 0.05)";

function drawGradient(canvas, x, y, radius1, radius2 ,color) {
    let ctx = canvas.getContext('2d');
    let {
        width,
        height
    } = canvas.getBoundingClientRect();

    let grd = ctx.createRadialGradient(x, y, radius1, x, y, radius2);
    grd.addColorStop(0, color);
    grd.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, width, height);
}

function fadeOut(canvas) {
    let ctx = canvas.getContext('2d');
    let {
        width,
        height
    } = canvas.getBoundingClientRect();
    let imageData = ctx.getImageData(0, 0, width, height);
    let data = imageData.data;
    for (var i = 0; i < data.length; i += 4) {
        data[i + 3] -= 1;
    }
    ctx.putImageData(imageData, 0, 0);
}
let source = {
    x: 0,
    y: 0
}

function windowOnMuseMove(e) {
    source.x = e.clientX;
    source.y = e.clientY;
}


let count = 0;

function frame() {
    let radius1 = 100;
    let radius2 = radius1*2 + radius1 * (Math.sin((tiem) / 10 * Math.PI / 2) * Math.cos((tiem) / 60 * Math.PI / 2)); 
    drawGradient(bgCanvasElement, source.x, source.y,radius1,radius2,COLOR);
    fadeOut(bgCanvasElement);
//     let radius1smoll = 25;
//     let radius2smoll = radius1smoll*2 + radius1smoll * (Math.sin((tiem) / 10 * Math.PI / 2) * Math.cos((tiem) / 60 * Math.PI / 2));
//     let newX = source.x + 50 +radius1 * Math.sin((tiem) / 60 * Math.PI / 2);
//     let newY = source.y +radius1 * Math.cos((tiem) / 60 * Math.PI / 2);
//     drawGradient(kowalskiCanvasElement, newX,newY,radius1smoll,radius2smoll,LAST_COLOR);
    
// {
//     let radius1smoll = 25;
//     let radius2smoll = radius1smoll*2 + radius1smoll * (Math.sin((tiem) / 10 * Math.PI / 2) * Math.cos((tiem) / 60 * Math.PI / 2));
//     let newX = source.x - 50 +radius1 * Math.sin((tiem) / 60 * Math.PI / 2);
//     let newY = source.y -radius1 * Math.cos((tiem) / 60 * Math.PI / 2);
//     drawGradient(kowalskiCanvasElement, newX,newY,radius1smoll,radius2smoll,LAST_COLOR);
// }
   
    fadeOut(kowalskiCanvasElement);

    if (count == 0) {   
        // LAST_COLOR = COLOR     
        COLOR = COLORS[getRandomInt(0, COLORS.length)];
    }
    count++;
    count %= 30;

    tiem++;
}

window.addEventListener("mousemove", windowOnMuseMove)


function step() {
    frame();
    window.requestAnimationFrame(step);
}
window.requestAnimationFrame(step);