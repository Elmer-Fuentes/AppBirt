export async function getBirdsFromGuatemala() {
  let response;
  try {
    response = await fetch('/api/xeno-canto?query=cnt%3Aguatemala%20grp%3Abirds');
  } catch {
    throw new Error('No fue posible conectar con Xeno-canto. Revisa tu conexión e inténtalo de nuevo.');
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error('La respuesta de Xeno-canto no contiene JSON válido.');
  }

  if (!response.ok) {
    if (data.error === 'No se ha configurado la API key de Xeno-canto.') {
      throw new Error(data.error);
    }
    if (response.status === 401 || response.status === 403) {
      throw new Error('Xeno-canto rechazó la API key. Verifica que sea válida.');
    }
    throw new Error(data.message || data.error || `Xeno-canto respondió con un error (HTTP ${response.status}).`);
  }

  if (!data || !Array.isArray(data.recordings)) {
    throw new Error('La respuesta del servicio no contiene una lista válida de grabaciones.');
  }
  return data.recordings;
}
