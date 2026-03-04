
function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = now.getMinutes();
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  document.getElementById('clock').textContent =
    `${h}:${String(m).padStart(2, '0')} ${ampm}`;
}
setInterval(updateClock, 1000);
updateClock();

let isCelsius = true;
let currentCity = 'New York';

const weatherDB = {
  'new york': {
    city: 'New York', country: 'US',
    temp_c: 8, feels_c: 5, humidity: 62, wind: 18, uv: 3,
    desc: 'Partly Cloudy', icon: '⛅',
    sunrise: '6:48 AM', sunset: '5:52 PM', sunPct: 65, aqi: 42,
    hourly: [
      {t:6, ic:'🌙', tmp:5}, {t:7,  ic:'🌤', tmp:6},
      {t:8, ic:'⛅', tmp:7}, {t:9,  ic:'⛅', tmp:8},
      {t:10,ic:'🌥', tmp:9}, {t:11, ic:'🌥', tmp:10},
      {t:12,ic:'☁️', tmp:9}, {t:13, ic:'🌦', tmp:8}
    ],
    forecast: [
      {d:'Today',ic:'⛅',hi:10,lo:4,  c:'Partly Cloudy'},
      {d:'Thu',  ic:'🌧',hi:8, lo:3,  c:'Rainy'},
      {d:'Fri',  ic:'🌥',hi:11,lo:5,  c:'Overcast'},
      {d:'Sat',  ic:'☀️',hi:14,lo:6, c:'Sunny'},
      {d:'Sun',  ic:'⛅',hi:13,lo:7,  c:'Partly Cloudy'}
    ],
    precip: [10,5,30,55,80,65,40,20,15,10,8,5]
  },

  'london': {
    city: 'London', country: 'GB',
    temp_c: 11, feels_c: 8, humidity: 78, wind: 24, uv: 2,
    desc: 'Light Rain', icon: '🌧',
    sunrise: '7:15 AM', sunset: '5:30 PM', sunPct: 30, aqi: 55,
    hourly: [
      {t:6, ic:'🌧', tmp:9},  {t:7, ic:'🌧', tmp:9},
      {t:8, ic:'🌦', tmp:10}, {t:9, ic:'🌦', tmp:11},
      {t:10,ic:'🌥', tmp:12}, {t:11,ic:'⛅', tmp:12},
      {t:12,ic:'⛅', tmp:11}, {t:13,ic:'🌧', tmp:10}
    ],
    forecast: [
      {d:'Today',ic:'🌧',hi:12,lo:8, c:'Rainy'},
      {d:'Thu',  ic:'🌦',hi:13,lo:9, c:'Showers'},
      {d:'Fri',  ic:'⛅',hi:14,lo:8, c:'Partly Cloudy'},
      {d:'Sat',  ic:'🌥',hi:13,lo:9, c:'Cloudy'},
      {d:'Sun',  ic:'🌧',hi:11,lo:7, c:'Rainy'}
    ],
    precip: [60,70,55,45,30,40,65,80,75,60,50,55]
  },

  'tokyo': {
    city: 'Tokyo', country: 'JP',
    temp_c: 16, feels_c: 14, humidity: 55, wind: 12, uv: 5,
    desc: 'Clear Sky', icon: '☀️',
    sunrise: '6:20 AM', sunset: '5:45 PM', sunPct: 72, aqi: 28,
    hourly: [
      {t:6, ic:'🌤', tmp:12}, {t:7, ic:'☀️', tmp:14},
      {t:8, ic:'☀️', tmp:15}, {t:9, ic:'☀️', tmp:16},
      {t:10,ic:'☀️', tmp:17}, {t:11,ic:'🌤', tmp:17},
      {t:12,ic:'🌤', tmp:17}, {t:13,ic:'⛅', tmp:16}
    ],
    forecast: [
      {d:'Today',ic:'☀️',hi:17,lo:10, c:'Sunny'},
      {d:'Thu',  ic:'🌤',hi:18,lo:11, c:'Mostly Sunny'},
      {d:'Fri',  ic:'⛅',hi:16,lo:9,  c:'Partly Cloudy'},
      {d:'Sat',  ic:'🌧',hi:14,lo:10, c:'Rainy'},
      {d:'Sun',  ic:'🌥',hi:15,lo:9,  c:'Cloudy'}
    ],
    precip: [3,2,5,4,3,5,8,10,6,4,2,3]
  },

  'dubai': {
    city: 'Dubai', country: 'AE',
    temp_c: 32, feels_c: 36, humidity: 45, wind: 15, uv: 9,
    desc: 'Hazy Sunshine', icon: '🌤',
    sunrise: '6:50 AM', sunset: '6:15 PM', sunPct: 85, aqi: 72,
    hourly: [
      {t:6, ic:'🌤', tmp:27}, {t:7, ic:'☀️', tmp:29},
      {t:8, ic:'☀️', tmp:31}, {t:9, ic:'☀️', tmp:33},
      {t:10,ic:'☀️', tmp:35}, {t:11,ic:'☀️', tmp:36},
      {t:12,ic:'☀️', tmp:38}, {t:13,ic:'☀️', tmp:37}
    ],
    forecast: [
      {d:'Today',ic:'🌤',hi:38,lo:26, c:'Hazy'},
      {d:'Thu',  ic:'☀️',hi:39,lo:27, c:'Sunny'},
      {d:'Fri',  ic:'☀️',hi:40,lo:28, c:'Hot & Sunny'},
      {d:'Sat',  ic:'🌤',hi:37,lo:26, c:'Partly Hazy'},
      {d:'Sun',  ic:'☀️',hi:38,lo:27, c:'Sunny'}
    ],
    precip: [0,0,0,0,0,0,0,0,0,0,0,0]
  },

  'sydney': {
    city: 'Sydney', country: 'AU',
    temp_c: 24, feels_c: 22, humidity: 68, wind: 20, uv: 7,
    desc: 'Mostly Sunny', icon: '🌤',
    sunrise: '6:10 AM', sunset: '7:48 PM', sunPct: 78, aqi: 18,
    hourly: [
      {t:6, ic:'🌤', tmp:20}, {t:7, ic:'☀️', tmp:21},
      {t:8, ic:'☀️', tmp:23}, {t:9, ic:'☀️', tmp:24},
      {t:10,ic:'🌤', tmp:25}, {t:11,ic:'⛅', tmp:25},
      {t:12,ic:'⛅', tmp:24}, {t:13,ic:'🌤', tmp:24}
    ],
    forecast: [
      {d:'Today',ic:'🌤',hi:25,lo:18, c:'Mostly Sunny'},
      {d:'Thu',  ic:'⛅',hi:23,lo:17, c:'Partly Cloudy'},
      {d:'Fri',  ic:'🌦',hi:20,lo:16, c:'Showers'},
      {d:'Sat',  ic:'☀️',hi:26,lo:18, c:'Sunny'},
      {d:'Sun',  ic:'☀️',hi:27,lo:19, c:'Sunny'}
    ],
    precip: [2,1,3,2,5,8,12,6,4,2,1,0]
  },

  'paris': {
    city: 'Paris', country: 'FR',
    temp_c: 9, feels_c: 6, humidity: 72, wind: 22, uv: 2,
    desc: 'Overcast', icon: '🌥',
    sunrise: '7:45 AM', sunset: '5:55 PM', sunPct: 25, aqi: 48,
    hourly: [
      {t:6, ic:'🌥', tmp:6}, {t:7, ic:'🌥', tmp:7},
      {t:8, ic:'🌥', tmp:8}, {t:9, ic:'⛅', tmp:9},
      {t:10,ic:'⛅', tmp:10},{t:11,ic:'🌤', tmp:10},
      {t:12,ic:'⛅', tmp:10},{t:13,ic:'🌥', tmp:9}
    ],
    forecast: [
      {d:'Today',ic:'🌥',hi:10,lo:5, c:'Overcast'},
      {d:'Thu',  ic:'🌧',hi:9, lo:4, c:'Rainy'},
      {d:'Fri',  ic:'🌦',hi:11,lo:5, c:'Showers'},
      {d:'Sat',  ic:'⛅',hi:13,lo:6, c:'Partly Cloudy'},
      {d:'Sun',  ic:'☀️',hi:15,lo:7, c:'Sunny'}
    ],
    precip: [15,20,25,30,35,40,45,35,25,20,15,20]
  }
};



function toF(c) {
  return Math.round(c * 9 / 5 + 32);
}

function getWeather(cityName) {
  const key   = cityName.toLowerCase().trim();
  const known = Object.keys(weatherDB);
  const match = known.find(k => key.includes(k) || k.includes(key));

  if (!match) {
    
    const temps = [-5, 0, 5, 10, 15, 20, 25, 30];
    const icons  = ['☀️','🌤','⛅','🌥','☁️','🌧','🌦','⛈','🌨','🌩'];
    const descs  = ['Clear Sky','Sunny','Partly Cloudy','Overcast',
                    'Light Rain','Showers','Thunderstorm','Snow Flurries'];
    const t  = temps[Math.floor(Math.random() * temps.length)];
    const ic = Math.floor(Math.random() * icons.length);

    return {
      city: cityName.charAt(0).toUpperCase() + cityName.slice(1),
      country: '??',
      temp_c: t, feels_c: t - 3,
      humidity: 50 + Math.floor(Math.random() * 40),
      wind: 5 + Math.floor(Math.random() * 30),
      uv: Math.floor(Math.random() * 10),
      desc: descs[ic % descs.length],
      icon: icons[ic],
      sunrise: '6:30 AM', sunset: '6:00 PM',
      sunPct: 50,
      aqi: 30 + Math.floor(Math.random() * 60),
      hourly: Array.from({ length: 8 }, (_, i) => ({
        t: 6 + i, ic: icons[ic], tmp: t + i
      })),
      forecast: ['Today','Thu','Fri','Sat','Sun'].map(d => ({
        d, ic: icons[(ic + 1) % icons.length],
        hi: t + 5, lo: t - 2,
        c: descs[(ic + 1) % descs.length]
      })),
      precip: Array.from({ length: 12 }, () => Math.floor(Math.random() * 60))
    };
  }

  return weatherDB[match];
}

function renderWeather(data) {
  const t     = isCelsius ? data.temp_c : toF(data.temp_c);
  const tFeel = isCelsius ? data.feels_c : toF(data.feels_c);
  const unit  = isCelsius ? '°C' : '°F';

  const aqiColor = data.aqi < 50 ? '#4ade80' : data.aqi < 100 ? '#fbbf24' : '#f87171';
  const aqiLabel = data.aqi < 50 ? 'Good'    : data.aqi < 100 ? 'Moderate' : 'Poor';
  const aqiPct   = Math.min(100, data.aqi / 2);

  const svgCur = data.sunPct;
  const startX = 10, endX = 230, peakY = 20, baseY = 80;
  const curX = startX + (endX - startX) * (svgCur / 100);
  const curY = baseY - Math.sin(Math.PI * (svgCur / 100)) * (baseY - peakY);

  document.getElementById('weatherContent').innerHTML = `

    <!-- ===== MAIN CARD ===== -->
    <div class="main-card">
      <div class="location-line">
        <div class="location-dot"></div>
        <div class="location-name">${data.city}</div>
        <div class="location-country">${data.country}</div>
        <div style="margin-left:auto">
          <div class="unit-toggle">
            <button class="unit-btn ${isCelsius ? 'active' : ''}" onclick="toggleUnit(true)">°C</button>
            <button class="unit-btn ${!isCelsius ? 'active' : ''}" onclick="toggleUnit(false)">°F</button>
          </div>
        </div>
      </div>

      <div class="temp-row">
        <div class="temp-main">${t}°</div>
        <div class="weather-icon-big">${data.icon}</div>
      </div>

      <div class="weather-desc">${data.desc}</div>
      <div class="feels-like">feels like ${tFeel}${unit}</div>

      <div class="divider"></div>

      <div class="stats-row">
        <div class="stat">
          <div class="stat-label">Humidity</div>
          <div class="stat-value"><span class="stat-icon">💧</span>${data.humidity}%</div>
        </div>
        <div class="stat">
          <div class="stat-label">Wind</div>
          <div class="stat-value"><span class="stat-icon">💨</span>${data.wind} km/h</div>
        </div>
        <div class="stat">
          <div class="stat-label">UV Index</div>
          <div class="stat-value"><span class="stat-icon">☀</span>${data.uv}</div>
        </div>
      </div>
    </div>

    <!-- ===== HOURLY FORECAST ===== -->
    <div class="section-label">Hourly Forecast</div>
    <div class="hourly-scroll">
      ${data.hourly.map((h, i) => {
        const ht    = isCelsius ? h.tmp : toF(h.tmp);
        const label = h.t < 12 ? `${h.t}AM` : h.t === 12 ? '12PM' : `${h.t - 12}PM`;
        return `<div class="hour-card ${i === 0 ? 'active' : ''}">
          <div class="hour-time">${label}</div>
          <div class="hour-icon">${h.ic}</div>
          <div class="hour-temp">${ht}°</div>
        </div>`;
      }).join('')}
    </div>

    <!-- ===== 5-DAY FORECAST ===== -->
    <div class="section-label">5-Day Forecast</div>
    <div class="forecast-card">
      ${data.forecast.map(f => {
        const fhi = isCelsius ? f.hi : toF(f.hi);
        const flo = isCelsius ? f.lo : toF(f.lo);
        return `<div class="forecast-row">
          <div>
            <div class="forecast-day">${f.d}</div>
            <div class="forecast-cond">${f.c}</div>
          </div>
          <div class="forecast-icon">${f.ic}</div>
          <div class="forecast-temps">
            <span class="temp-hi">${fhi}°</span>
            <span class="temp-lo">${flo}°</span>
          </div>
        </div>`;
      }).join('')}
    </div>

    <!-- ===== SUNRISE / SUNSET ===== -->
    <div class="sun-card">
      <div class="section-label" style="margin-bottom:0">Sunrise &amp; Sunset</div>
      <div class="sun-arc">
        <svg class="sun-arc-path" viewBox="0 0 240 90" fill="none">
          <defs>
            <linearGradient id="arcGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"         stop-color="rgba(251,191,36,0.1)"/>
              <stop offset="${svgCur}%" stop-color="rgba(251,191,36,0.5)"/>
              <stop offset="${svgCur}%" stop-color="rgba(100,116,139,0.2)"/>
              <stop offset="100%"       stop-color="rgba(100,116,139,0.1)"/>
            </linearGradient>
          </defs>
          <path d="M10 80 Q120 ${peakY} 230 80"
                stroke="url(#arcGrad)" stroke-width="2"
                fill="none" stroke-dasharray="4 2"/>
          <line x1="10" y1="82" x2="230" y2="82"
                stroke="rgba(100,116,139,0.2)" stroke-width="1"/>
          <circle cx="${curX}" cy="${curY}" r="8" fill="#fbbf24" opacity="0.9">
            <animate attributeName="opacity" values="0.7;1;0.7"
                     dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="${curX}" cy="${curY}" r="14" fill="#fbbf24" opacity="0.15"/>
        </svg>
      </div>
      <div class="sun-times">
        <div>
          <div class="sun-time-label">Sunrise</div>
          <div class="sun-time-val">🌅 ${data.sunrise}</div>
        </div>
        <div style="text-align:right">
          <div class="sun-time-label">Sunset</div>
          <div class="sun-time-val">🌇 ${data.sunset}</div>
        </div>
      </div>
    </div>

    <!-- ===== PRECIPITATION ===== -->
    <div class="precip-card">
      <div class="precip-header">
        <div class="section-label" style="margin-bottom:0">Precipitation</div>
        <div class="precip-subtitle">next 12 hours</div>
      </div>
      <div class="precip-bars">
        ${data.precip.map((p, i) => `
          <div class="precip-bar-wrap">
            <div class="precip-bar"
                 style="height:${p}%; max-height:52px; min-height:${p > 0 ? 4 : 0}px">
            </div>
            <div class="precip-label">${(i + 1) * 2}h</div>
          </div>`
        ).join('')}
      </div>
    </div>

    <!-- ===== AIR QUALITY ===== -->
    <div class="aqi-card">
      <div class="aqi-header">
        <div class="section-label" style="margin-bottom:0">Air Quality</div>
        <div class="aqi-status"
             style="color:${aqiColor}; background:${aqiColor}18; border-color:${aqiColor}30">
          ${aqiLabel}
        </div>
        <div class="aqi-value" style="color:${aqiColor}">${data.aqi}</div>
      </div>
      <div class="aqi-bar-wrap">
        <div class="aqi-bar-fill"
             style="width:${aqiPct}%; background:linear-gradient(90deg,${aqiColor},${aqiColor}88)">
        </div>
      </div>
      <div class="aqi-labels">
        <span>0 Good</span>
        <span>50 Moderate</span>
        <span>100 Poor</span>
        <span>200 Hazardous</span>
      </div>
    </div>
  `;
}

function handleSearch() {
  const val = document.getElementById('searchInput').value.trim();
  if (!val) return;

  document.getElementById('weatherContent').innerHTML = `
    <div class="loading">
      <div class="spinner"></div>
      fetching conditions...
    </div>
  `;

  setTimeout(() => {
    const data = getWeather(val);
    currentCity = data.city;
    renderWeather(data);
  }, 600);
}

function toggleUnit(toCelsius) {
  isCelsius = toCelsius;
  renderWeather(getWeather(currentCity));
}

document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') handleSearch();
});

setTimeout(() => {
  renderWeather(getWeather('New York'));
}, 800);