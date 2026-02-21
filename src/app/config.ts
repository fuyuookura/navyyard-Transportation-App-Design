/**
 * Mapbox token. Vite bakes this at build time.
 * - Local: create .env from .env.example and set VITE_MAPBOX_ACCESS_TOKEN.
 * - Cloud Run: pass --build-arg VITE_MAPBOX_ACCESS_TOKEN when building the Docker image.
 */
export const MAPBOX_TOKEN =
  import.meta.env.VITE_MAPBOX_ACCESS_TOKEN ?? "";
export const MAP_STYLE = "mapbox://styles/fuyuookura/cmlvwelro00gf01qpcua39fi7";
