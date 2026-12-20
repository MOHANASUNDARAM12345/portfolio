import React, { useCallback, useEffect, useRef, useState } from "react";
import "./Weather.css";
import { playClick } from "./Sound";

// Key-free services (no API secrets in frontend code):
//  - Weather:          Open-Meteo forecast
//  - Reverse geocode:  BigDataCloud client API (city / region / country from coordinates)
//  - IP fallback:      ipapi.co, then ipwho.is (approximate city from the visitor's own IP)
// Location priority: browser Geolocation -> IP geolocation -> manual city search.
// Visitor coordinates are kept only in memory for this widget session — never stored
// or persisted — and location is detected once on open (plus the explicit Refresh/Retry buttons).
const FORECAST = "https://api.open-meteo.com/v1/forecast";
const GEOCODING = "https://geocoding-api.open-meteo.com/v1/search";
const QUICK_CITIES = ["Trichy", "Chennai", "Coimbatore", "Bengaluru"];

function describeCode(code, isDay) {
  if (code === 0) return { label: "Clear sky", icon: isDay ? "bx-sun" : "bx-moon" };
  if (code === 1) return { label: "Mainly clear", icon: isDay ? "bx-cloud-sun" : "bx-moon" };
  if (code === 2) return { label: "Partly cloudy", icon: isDay ? "bx-cloud-sun" : "bx-cloud-moon" };
  if (code === 3) return { label: "Overcast", icon: "bx-cloud" };
  if (code === 45 || code === 48) return { label: "Foggy", icon: "bx-cloud" };
  if (code >= 51 && code <= 57) return { label: "Drizzle", icon: "bx-cloud-drizzle" };
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return { label: "Rainy", icon: "bx-cloud-rain" };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: "Snowy", icon: "bx-cloud-snow" };
  if (code === 95 || code === 96 || code === 99) return { label: "Thunderstorm", icon: "bx-cloud-lightning" };
  return { label: "Cloudy", icon: "bx-cloud" };
}

function formatPlace({ city, region, country }) {
  const parts = [city, region, country].filter(Boolean)
    .filter((v, i, a) => a.findIndex((x) => x.toLowerCase() === v.toLowerCase()) === i);
  return parts.join(", ");
}

async function fetchWeather(lat, lon) {
  const url = `${FORECAST}?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,is_day,wind_speed_10m&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Weather service unavailable");
  const data = await res.json();
  if (!data.current) throw new Error("Weather data unavailable");
  return data.current;
}

async function reverseGeocode(lat, lon) {
  try {
    const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`);
    if (!res.ok) return null;
    const d = await res.json();
    const place = { city: d.city || d.locality || "", region: d.principalSubdivision || "", country: d.countryName || "" };
    return place.city || place.region ? place : null;
  } catch (e) { return null; }
}

// Approximate location from the visitor's own public IP. Throws if both services fail.
async function ipLocate() {
  try {
    const r = await fetch("https://ipapi.co/json/");
    if (r.ok) {
      const d = await r.json();
      if (Number.isFinite(d.latitude) && Number.isFinite(d.longitude)) {
        return { lat: d.latitude, lon: d.longitude, city: d.city || "", region: d.region || "", country: d.country_name || "" };
      }
    }
  } catch (e) { /* fall through to second service */ }
  const r2 = await fetch("https://ipwho.is/");
  if (!r2.ok) throw new Error("IP location unavailable");
  const d2 = await r2.json();
  if (d2.success === false || !Number.isFinite(d2.latitude)) throw new Error("IP location unavailable");
  return { lat: d2.latitude, lon: d2.longitude, city: d2.city || "", region: d2.region || "", country: d2.country || "" };
}

function Weather() {
  const [weather, setWeather] = useState(null); // {place, source, temp, feels, humidity, wind, code, isDay}
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [failed, setFailed] = useState(false); // both detection methods failed
  const [query, setQuery] = useState("");
  const sourceRef = useRef(null); // {lat, lon, place, source} — memory only, never persisted
  const startedRef = useRef(false);

  // kind: "gps" | "ip" | "search". place may be null -> reverse-geocode the coordinates.
  const loadForCoords = useCallback(async (lat, lon, place, kind) => {
    setLoading(true); setError(""); setFailed(false);
    try {
      const cur = await fetchWeather(lat, lon);
      const resolved = place && (place.city || place.region)
        ? place
        : (await reverseGeocode(lat, lon)) || { city: "Your Location", region: "", country: "" };
      const w = {
        place: formatPlace(resolved), source: kind,
        temp: Math.round(cur.temperature_2m), feels: Math.round(cur.apparent_temperature),
        humidity: cur.relative_humidity_2m, wind: Math.round(cur.wind_speed_10m),
        code: cur.weather_code, isDay: cur.is_day === 1,
      };
      setWeather(w);
      sourceRef.current = { lat, lon, place: resolved, source: kind };
    } catch (e) {
      setError("Couldn't load weather right now. Check your connection and try Refresh.");
    } finally { setLoading(false); }
  }, []);

  const loadByIp = useCallback(async () => {
    try {
      const loc = await ipLocate();
      await loadForCoords(loc.lat, loc.lon, loc, "ip");
    } catch (e) {
      setLoading(false); setWeather(null); setFailed(true);
    }
  }, [loadForCoords]);

  // Priority 1: browser Geolocation. Priority 2 (on denial/unavailable/timeout): IP location.
  const detectLocation = useCallback(() => {
    setFailed(false); setError("");
    if (!navigator.geolocation) { setLoading(true); loadByIp(); return; }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => loadForCoords(pos.coords.latitude, pos.coords.longitude, null, "gps"),
      () => loadByIp(),
      { timeout: 8000, maximumAge: 600000 }
    );
  }, [loadByIp, loadForCoords]);

  const searchCity = useCallback(async (raw) => {
    const name = (raw ?? "").trim();
    if (!name) return;
    setLoading(true); setError(""); setFailed(false);
    try {
      const res = await fetch(`${GEOCODING}?name=${encodeURIComponent(name)}&count=1&language=en&format=json`);
      if (!res.ok) throw new Error("search failed");
      const data = await res.json();
      const hit = data.results && data.results[0];
      if (!hit) {
        setError(`No city found for “${name}”. Try another spelling.`);
        setLoading(false);
        return;
      }
      await loadForCoords(hit.latitude, hit.longitude,
        { city: hit.name, region: hit.admin1 || "", country: hit.country || "" }, "search");
    } catch (e) {
      setError("City search failed. Please try again.");
      setLoading(false);
    }
  }, [loadForCoords]);

  useEffect(() => {
    if (startedRef.current) return; // detect once per visit — no continuous tracking
    startedRef.current = true;
    detectLocation();
  }, [detectLocation]);

  const onSubmit = (e) => { e.preventDefault(); playClick(); searchCity(query); };
  const onRefresh = () => {
    playClick();
    const s = sourceRef.current;
    if (s) loadForCoords(s.lat, s.lon, s.place, s.source); // refetch weather only, same in-memory spot
    else detectLocation();
  };
  const onRetry = () => { playClick(); detectLocation(); };

  const info = weather ? describeCode(weather.code, weather.isDay) : null;
  const sourceLabel = weather
    ? weather.source === "gps" ? "Your precise location"
      : weather.source === "ip" ? "Approximate location"
      : "Searched city"
    : "";

  return (
    <div className="weather" aria-label="Current weather">
      <div className="weather-head">
        <h2><i className="bx bx-cloud-sun"></i> Weather</h2>
        <button type="button" className="weather-refresh" onClick={onRefresh} disabled={loading}
          aria-label="Refresh weather" title="Refresh weather">
          <i className={`bx bx-refresh ${loading ? "spin" : ""}`}></i>
        </button>
      </div>

      {loading && !weather && <p className="weather-loading"><span className="weather-spinner" aria-hidden="true"></span> Detecting your location…</p>}
      {error && <p className="weather-error" role="alert">{error}</p>}

      {failed && !weather && (
        <div className="weather-failed">
          <p className="weather-notice">Unable to detect your location. Search for your city.</p>
          <button type="button" className="weather-retry" onClick={onRetry} disabled={loading}>
            <i className="bx bx-current-location"></i> Retry location detection
          </button>
        </div>
      )}

      {weather && (
        <div className="weather-info">
          <p className="weather-city"><i className="bx bx-map-pin"></i> {weather.place}</p>
          <div className="weather-temp-row">
            <i className={`bx ${info.icon} weather-icon`} aria-hidden="true"></i>
            <span className="weather-temp">{weather.temp}°C</span>
          </div>
          <p className="weather-cond">{info.label}</p>
          <div className="weather-meta">
            <span><i className="bx bx-thermometer"></i> Feels like {weather.feels}°C</span>
            <span><i className="bx bx-droplet"></i> Humidity {weather.humidity}%</span>
            <span><i className="bx bx-wind"></i> Wind {weather.wind} km/h</span>
          </div>
          <p className="weather-source"><i className="bx bx-navigation"></i> {sourceLabel}</p>
          {loading && <p className="weather-loading small">Refreshing…</p>}
        </div>
      )}

      <form className="weather-search" onSubmit={onSubmit} role="search">
        <label className="sr-only" htmlFor="weather-city">Search weather by city</label>
        <input id="weather-city" type="text" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city — e.g. Trichy" autoComplete="off" />
        <button type="submit" disabled={loading || !query.trim()} aria-label="Search city weather">
          <i className="bx bx-search"></i>
        </button>
      </form>
      <div className="weather-chips">
        {QUICK_CITIES.map((c) => (
          <button type="button" key={c} onClick={() => { playClick(); setQuery(c); searchCity(c); }}>{c}</button>
        ))}
      </div>
    </div>
  );
}
export default Weather;
