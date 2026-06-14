let electricityKwhTotal = 0;
let members = 1;

function showSection(id) {
    document.querySelectorAll('.box').forEach(box => {
        box.style.display = 'none';
    });
    document.getElementById(id).style.display = 'block';
}

function calculateElectricity() {
    members = Number(document.getElementById("members").value) || 1;
    const fans = Number(document.getElementById("fans").value) || 0;
    const led = Number(document.getElementById("led").value) || 0;

    electricityKwhTotal = (fans * 0.05) + (led * 0.02);

    document.getElementById("summary").innerHTML = `
        <p><b>Members:</b> ${members}</p>
        <p><b>Electricity Usage:</b> ${electricityKwhTotal.toFixed(2)} kWh/day</p>
    `;

    drawCircleScore(Math.max(0, 100 - electricityKwhTotal * 10));
}

function drawCircleScore(score) {
    const canvas = document.getElementById("circleScore");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, 250, 250);

    ctx.beginPath();
    ctx.arc(125, 125, 100, 0, 2 * Math.PI);
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 20;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(
        125,
        125,
        100,
        -Math.PI / 2,
        (score / 100) * 2 * Math.PI - Math.PI / 2
    );
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 20;
    ctx.stroke();

    ctx.font = "bold 32px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#111";
    ctx.fillText(score + "%", 125, 125);
}

showSection("startBox");
