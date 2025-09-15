async function cargarCSV(ruta) {
  const resp = await fetch(ruta);
  const texto = await resp.text();
  const filas = texto.trim().split("\n").map(f => f.split(","));
  const headers = filas.shift();
  return { headers, data: filas };
}