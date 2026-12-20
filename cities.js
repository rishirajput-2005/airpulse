/**
 * cities.js - List of 40 major Indian cities and shared AQI utility functions
 * Used across all pages (index.html, compare.html, map.html)
 */

const CITIES = [
  { id: 1, name: "Delhi", state: "Delhi", lat: 28.6139, lon: 77.2090 },
  { id: 2, name: "Noida", state: "Uttar Pradesh", lat: 28.5355, lon: 77.3910 },
  { id: 3, name: "Ghaziabad", state: "Uttar Pradesh", lat: 28.6692, lon: 77.4538 },
  { id: 4, name: "Gurugram", state: "Haryana", lat: 28.4595, lon: 77.0266 },
  { id: 5, name: "Faridabad", state: "Haryana", lat: 28.4089, lon: 77.3178 },
  { id: 6, name: "Mumbai", state: "Maharashtra", lat: 19.0760, lon: 72.8777 },
  { id: 7, name: "Pune", state: "Maharashtra", lat: 18.5204, lon: 73.8567 },
  { id: 8, name: "Nagpur", state: "Maharashtra", lat: 21.1458, lon: 79.0882 },
  { id: 9, name: "Kolkata", state: "West Bengal", lat: 22.5726, lon: 88.3639 },
  { id: 10, name: "Chennai", state: "Tamil Nadu", lat: 13.0827, lon: 80.2707 },
  { id: 11, name: "Bengaluru", state: "Karnataka", lat: 12.9716, lon: 77.5946 },
  { id: 12, name: "Hyderabad", state: "Telangana", lat: 17.3850, lon: 78.4867 },
  { id: 13, name: "Ahmedabad", state: "Gujarat", lat: 23.0225, lon: 72.5714 },
  { id: 14, name: "Surat", state: "Gujarat", lat: 21.1702, lon: 72.8311 },
  { id: 15, name: "Jaipur", state: "Rajasthan", lat: 26.9124, lon: 75.7873 },
  { id: 16, name: "Jodhpur", state: "Rajasthan", lat: 26.2389, lon: 73.0243 },
  { id: 17, name: "Kota", state: "Rajasthan", lat: 25.2138, lon: 75.8648 },
  { id: 18, name: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lon: 80.9462 },
  { id: 19, name: "Kanpur", state: "Uttar Pradesh", lat: 26.4499, lon: 80.3319 },
  { id: 20, name: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lon: 82.9739 },
  { id: 21, name: "Agra", state: "Uttar Pradesh", lat: 27.1767, lon: 78.0081 },
  { id: 22, name: "Mathura", state: "Uttar Pradesh", lat: 27.4924, lon: 77.6737 },
  { id: 23, name: "Meerut", state: "Uttar Pradesh", lat: 28.9845, lon: 77.7064 },
  { id: 24, name: "Prayagraj", state: "Uttar Pradesh", lat: 25.4358, lon: 81.8463 },
  { id: 25, name: "Patna", state: "Bihar", lat: 25.5941, lon: 85.1376 },
  { id: 26, name: "Ranchi", state: "Jharkhand", lat: 23.3441, lon: 85.3096 },
  { id: 27, name: "Bhopal", state: "Madhya Pradesh", lat: 23.2599, lon: 77.4126 },
  { id: 28, name: "Indore", state: "Madhya Pradesh", lat: 22.7196, lon: 75.8577 },
  { id: 29, name: "Gwalior", state: "Madhya Pradesh", lat: 26.2183, lon: 78.1828 },
  { id: 30, name: "Jabalpur", state: "Madhya Pradesh", lat: 23.1815, lon: 79.9864 },
  { id: 31, name: "Chandigarh", state: "Punjab/Haryana", lat: 30.7333, lon: 76.7794 },
  { id: 32, name: "Amritsar", state: "Punjab", lat: 31.6340, lon: 74.8723 },
  { id: 33, name: "Ludhiana", state: "Punjab", lat: 30.9010, lon: 75.8573 },
  { id: 34, name: "Dehradun", state: "Uttarakhand", lat: 30.3165, lon: 78.0322 },
  { id: 35, name: "Srinagar", state: "Jammu & Kashmir", lat: 34.0837, lon: 74.7973 },
  { id: 36, name: "Raipur", state: "Chhattisgarh", lat: 21.2514, lon: 81.6296 },
  { id: 37, name: "Visakhapatnam", state: "Andhra Pradesh", lat: 17.6868, lon: 83.2185 },
  { id: 38, name: "Guwahati", state: "Assam", lat: 26.1445, lon: 91.7362 },
  { id: 39, name: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lon: 76.9558 },
  { id: 40, name: "Kochi", state: "Kerala", lat: 9.9312, lon: 76.2673 }
];

/**
 * Return category, color, badge, and health advisory based on AQI value:
 * 0-50: Good (Green)
 * 51-100: Moderate (Yellow)
 * 101-150: Unhealthy for Sensitive Groups (Orange)
 * 151-200: Unhealthy (Red)
 * 201-300: Very Unhealthy (Purple)
 * 300+: Hazardous (Maroon)
 */
function getAQIInfo(aqi) {
  if (aqi === null || aqi === undefined || isNaN(aqi)) {
    return {
      status: "Unavailable",
      color: "#9ca3af",
      badgeClass: "badge-na",
      level: "N/A",
      advice: "Live sensor data is currently unavailable for this city.",
      textColor: "#ffffff"
    };
  }

  const num = Math.round(Number(aqi));

  if (num <= 50) {
    return {
      status: "Good",
      color: "#10b981", // green
      badgeClass: "badge-good",
      level: "Good",
      advice: "Air quality is considered satisfactory, and air pollution poses little or no risk.",
      textColor: "#ffffff"
    };
  } else if (num <= 100) {
    return {
      status: "Moderate",
      color: "#eab308", // yellow
      badgeClass: "badge-satisfactory",
      level: "Moderate",
      advice: "Air quality is acceptable; however, unusually sensitive individuals may experience minor symptoms.",
      textColor: "#1f2937"
    };
  } else if (num <= 150) {
    return {
      status: "Unhealthy for Sensitive Groups",
      color: "#f97316", // orange
      badgeClass: "badge-moderate",
      level: "Sensitive Groups",
      advice: "Children, older adults, and people with respiratory or heart disease should reduce prolonged outdoor exertion.",
      textColor: "#ffffff"
    };
  } else if (num <= 200) {
    return {
      status: "Unhealthy",
      color: "#ef4444", // red
      badgeClass: "badge-poor",
      level: "Unhealthy",
      advice: "Everyone may begin to experience health effects. Wear an N95 mask and limit outdoor activities.",
      textColor: "#ffffff"
    };
  } else if (num <= 300) {
    return {
      status: "Very Unhealthy",
      color: "#a855f7", // purple
      badgeClass: "badge-very-poor",
      level: "Very Unhealthy",
      advice: "Health alert: Serious risk of respiratory impact for the entire population. Avoid all outdoor physical activity.",
      textColor: "#ffffff"
    };
  } else {
    return {
      status: "Hazardous",
      color: "#881337", // maroon
      badgeClass: "badge-severe",
      level: "Hazardous",
      advice: "Health emergency: Everyone is likely to be affected. Keep all doors and windows closed and run an air purifier.",
      textColor: "#ffffff"
    };
  }
}

/**
 * Fetch live AQI data for all cities in a single batch request from Open-Meteo Air Quality API
 * Endpoint: https://air-quality-api.open-meteo.com/v1/air-quality
 */
async function fetchAllCitiesAQI(forceRefresh = false) {
  const CACHE_KEY = "india_aqi_data_cache";
  const CACHE_TIME_KEY = "india_aqi_data_timestamp";

  if (!forceRefresh) {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      const cacheTime = sessionStorage.getItem(CACHE_TIME_KEY);
      if (cached && cacheTime) {
        const ageInSeconds = (Date.now() - Number(cacheTime)) / 1000;
        if (ageInSeconds < 300) { // 5 minutes cache
          return {
            cities: JSON.parse(cached),
            lastUpdated: new Date(Number(cacheTime)).toLocaleTimeString('en-US', {
              hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
            }),
            fromCache: true
          };
        }
      }
    } catch (e) {
      console.warn("Unable to read cache:", e);
    }
  }

  // Comma-separated latitudes and longitudes
  const lats = CITIES.map(c => c.lat.toFixed(4)).join(",");
  const lons = CITIES.map(c => c.lon.toFixed(4)).join(",");

  const apiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lats}&longitude=${lons}&current=us_aqi,pm2_5,pm10`;

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000); // 12 seconds timeout

    const response = await fetch(apiUrl, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`API returned an error: HTTP ${response.status}`);
    }

    const data = await response.json();
    const results = Array.isArray(data) ? data : [data];

    // Combine each city with its API response
    const combined = CITIES.map((city, index) => {
      const apiItem = results[index] || {};
      const current = apiItem.current || {};

      const aqi = (current.us_aqi !== undefined && current.us_aqi !== null) 
                  ? Math.round(current.us_aqi) 
                  : null;
      const pm25 = (current.pm2_5 !== undefined && current.pm2_5 !== null) 
                   ? Number(current.pm2_5.toFixed(1)) 
                   : null;
      const pm10 = (current.pm10 !== undefined && current.pm10 !== null) 
                   ? Number(current.pm10.toFixed(1)) 
                   : null;

      const aqiInfo = getAQIInfo(aqi);

      return {
        ...city,
        aqi: aqi,
        pm2_5: pm25,
        pm10: pm10,
        status: aqiInfo.status,
        color: aqiInfo.color,
        badgeClass: aqiInfo.badgeClass,
        advice: aqiInfo.advice
      };
    });

    const now = Date.now();
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(combined));
      sessionStorage.setItem(CACHE_TIME_KEY, now.toString());
    } catch (e) {
      console.warn("Unable to store in cache:", e);
    }

    return {
      cities: combined,
      lastUpdated: new Date(now).toLocaleTimeString('en-US', {
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
      }),
      fromCache: false
    };

  } catch (error) {
    console.error("Open-Meteo Air Quality fetch error:", error);
    throw error;
  }
}

/**
 * Mobile Navbar Toggle Setup
 */
function initMobileNavbar() {
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navMenu = document.getElementById("nav-menu");
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener("click", () => {
      navMenu.classList.toggle("open");
      hamburgerBtn.setAttribute("aria-expanded", navMenu.classList.contains("open"));
    });
  }
}

document.addEventListener("DOMContentLoaded", initMobileNavbar);
