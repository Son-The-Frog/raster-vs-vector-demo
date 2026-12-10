// Raster simulation (manipulating pixels)
const rCtx = document.getElementById('rasterCanvas').getContext('2d');
const rImg = rCtx.createImageData(200, 200);
for (let i = 0; i < rImg.data.length; i += 4) {
  let x = (i / 4) % 200;
  let y = Math.floor((i / 4) / 200);
  rImg.data[i] = x;     // Red
  rImg.data[i+1] = y;   // Green
  rImg.data[i+2] = 128; // Blue
  rImg.data[i+3] = 255; // Alpha
}
rCtx.putImageData(rImg, 0, 0);

// Vector simulation (mathematical shapes)
const vCtx = document.getElementById('vectorCanvas').getContext('2d');
vCtx.fillStyle = '#222';
vCtx.fillRect(0, 0, 200, 200);
vCtx.strokeStyle = '#00ffcc';
vCtx.lineWidth = 4;
vCtx.beginPath();
vCtx.arc(100, 100, 60, 0, Math.PI * 2);
vCtx.stroke();
vCtx.fillStyle = '#ff0066';
vCtx.beginPath();
vCtx.moveTo(100, 30);
vCtx.lineTo(170, 150);
vCtx.lineTo(30, 150);
vCtx.closePath();
vCtx.fill();