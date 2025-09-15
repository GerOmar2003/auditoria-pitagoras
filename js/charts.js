document.addEventListener("DOMContentLoaded", async () => {
  const { data: boletas } = await cargarCSV("data/boletas.csv");

  const meses = {};
  boletas.forEach(b => {
    const fecha = new Date(b[5]);
    const mes = fecha.toLocaleString("es-ES", { month: "long" });
    meses[mes] = (meses[mes] || 0) + 1;
  });

  new Chart(document.getElementById("graficoBoletas"), {
    type: "bar",
    data: {
      labels: Object.keys(meses),
      datasets: [{
        label: "Boletas emitidas",
        data: Object.values(meses),
        backgroundColor: "rgba(51,19,255,0.7)"
      }]
    }
  });

  const cajeros = {};
  boletas.forEach(b => {
    const cajero = b[3];
    cajeros[cajero] = (cajeros[cajero] || 0) + 1;
  });

  new Chart(document.getElementById("graficoCajeros"), {
    type: "pie",
    data: {
      labels: Object.keys(cajeros),
      datasets: [{
        data: Object.values(cajeros),
        backgroundColor: ["#3313ff", "#ff5733", "#28a745", "#ffc107"]
      }]
    }
  });
});