document.addEventListener("DOMContentLoaded", async () => {
  const { headers, data } = await cargarCSV("data/boletas.csv");

  $("#tablaBoletas").DataTable({
    data: data,
    columns: headers.map(h => ({ title: h })),
    pageLength: 10,
    language: {
      url: "https://cdn.datatables.net/plug-ins/1.13.4/i18n/es-ES.json"
    }
  });
});