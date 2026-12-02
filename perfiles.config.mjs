// Configuración del sitio de perfiles Biobío.
// Si cambias staleAfterDays, actualiza también la tabla "¿Por qué algunas plataformas están en gris?"
// en public/index.html.

export default {
  region: {
    name: "Biobío y océano adyacente",
    // [sur, oeste, norte, este] en grados decimales
    bbox: [-42, -90, -30, -70],
  },

  // Cuántos días hacia atrás se descargan y se muestran
  days: 30,

  // Una plataforma se muestra en gris si su último perfil es más antiguo que esto (días)
  staleAfterDays: { argo: 11, fv: 3 },

  // ── Flotadores Argo: ERDDAP de Ifremer (Argo GDAC) ────────────────────────
  argo: {
    server: "https://erddap.ifremer.fr/erddap",
    datasetId: "ArgoFloats",
    direction: "A",              // solo perfiles ascendentes (el perfil estándar de Argo)
    qcOk: ["1", "2"],            // banderas Argo aceptadas: 1 = bueno, 2 = probablemente bueno
    positionQcOk: ["1", "2", "5", "8"],
    validTemp: [-2.5, 40],       // °C, rango físico (además del QC)
    validPsal: [2, 41],          // PSU
    minPoints: 5,
  },

  // ── Embarcaciones pesqueras: ERDDAP de FVON ───────────────────────────────
  fvon: {
    server: "https://erddap.fvon.org/erddap",
    datasetId: "FVON_Profile_FV_NRT",
    // El dataset no trae banderas QC por fila: se filtra aquí.
    validTemp: [-2, 30],         // °C
    maxDepth: 1500,              // m
    despikeC: 1.5,               // se elimina un punto que se aparte más de esto de la mediana de sus 5 vecinos
    minPoints: 4,
    minSpanM: 3,                 // el perfil debe cubrir al menos 3 m de profundidad
  },
};
