const SUN_SVG = `
<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="5" fill="#FFD700">
        <animate attributeName="r" values="5;6;5" dur="3s" repeatCount="indefinite" />
    </circle>
    <g stroke="#FFD700" stroke-width="2" stroke-linecap="round">
        <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </g>
</svg>`;

// Live Clock functionality
function updateLiveTime() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
    document.getElementById('current-time').innerText = timeStr;
}
setInterval(updateLiveTime, 1000);

async function getWeather() {
    const city = document.getElementById('cityInput').value;
    const days = document.getElementById('daysInput').value;

    try {
        const response = await fetch(`http://localhost:8080/weather/forecast?city=${city}&days=${days}`);
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        console.error("Fetch failed:", error);
        alert("Make sure your API server is running at localhost:8080");
    }
}

function updateUI(data) {
    // Hero Update
    document.getElementById('city-name').innerText = data.weatherResponse.city;
    document.getElementById('current-temp').innerText = Math.round(data.weatherResponse.temperature);
    document.getElementById('condition-text').innerText = data.weatherResponse.condition;
    document.getElementById('main-icon').innerHTML = SUN_SVG;
    document.getElementById('date-now').innerText = new Date().toDateString();

    // High/Low Range (Taken from the first day of forecast)
    const todayData = data.daysTemp[0];
    document.getElementById('hero-high').innerText = Math.round(todayData.maxTemp);
    document.getElementById('hero-low').innerText = Math.round(todayData.minTemp);

    // Forecast Cards
    const forecastList = document.getElementById('forecast-list');
    forecastList.innerHTML = '';
    
    data.daysTemp.forEach(day => {
        const d = new Date(day.date);
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="card-day">${d.toLocaleDateString('en-US', {weekday: 'short'})}</div>
            <div class="card-icon">${SUN_SVG}</div>
            <div class="card-temp">${Math.round(day.maxTemp)}° / ${Math.round(day.minTemp)}°</div>
        `;
        forecastList.appendChild(card);
    });

    drawSmoothGraph(data.daysTemp);
    updateLiveTime();
}

function drawSmoothGraph(daysTemp) {
    const stroke = document.getElementById('graph-stroke');
    const area = document.getElementById('graph-area');
    
    if (!daysTemp || daysTemp.length < 2) return;

    const temps = daysTemp.map(d => d.avgTemp);
    const maxT = Math.max(...temps);
    const minT = Math.min(...temps);
    const range = (maxT - minT) || 1;

    let pathD = "";
    const width = 700;
    const step = width / (daysTemp.length - 1);
    let prevY = 0;

    daysTemp.forEach((day, i) => {
        const x = i * step;
        // Map average temp to SVG Y coordinate (10-100 range)
        const y = 100 - (((day.avgTemp - minT) / range) * 80 + 10);
        
        if (i === 0) {
            pathD += `M ${x} ${y}`;
        } else {
            const prevX = (i - 1) * step;
            const cpX = prevX + (x - prevX) / 2;
            pathD += ` C ${cpX} ${prevY}, ${cpX} ${y}, ${x} ${y}`;
        }
        prevY = y;
    });

    stroke.setAttribute('d', pathD);
    area.setAttribute('d', pathD + ` L 700 120 L 0 120 Z`);
}

// Initial fetch on page load
getWeather();