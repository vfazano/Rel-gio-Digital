const defaultCities = [
    {
        city: "São Paulo",
        zone: "America/Sao_Paulo",
        country: "Brasil",
        icon: "🇧🇷"
    },
    {
        city: "Nova York",
        zone: "America/New_York",
        country: "Estados Unidos",
        icon: "🇺🇸"
    },
    {
        city: "Londres",
        zone: "Europe/London",
        country: "Reino Unido",
        icon: "🇬🇧"
    },
    {
        city: "Lisboa",
        zone: "Europe/Lisbon",
        country: "Portugal",
        icon: "🇵🇹"
    },
    {
        city: "Dubai",
        zone: "Asia/Dubai",
        country: "Emirados Árabes",
        icon: "🇦🇪"
    },
    {
        city: "Tóquio",
        zone: "Asia/Tokyo",
        country: "Japão",
        icon: "🇯🇵"
    },
    {
        city: "Sydney",
        zone: "Australia/Sydney",
        country: "Austrália",
        icon: "🇦🇺"
    },
    {
        city: "Paris",
        zone: "Europe/Paris",
        country: "França",
        icon: "🇫🇷"
    },
    {
        city: "Toronto",
        zone: "America/Toronto",
        country: "Canadá",
        icon: "🇨🇦"
    }
];

let cities = JSON.parse(
    localStorage.getItem("worldClockCities")
) || defaultCities;

const clockGrid = document.getElementById("clock-grid");
const searchInput = document.getElementById("search");
const resultsSection = document.getElementById("search-results");
const resultsList = document.getElementById("results-list");
const cityCounter = document.getElementById("city-counter");

const heroTime = document.getElementById("hero-time");
const heroDate = document.getElementById("hero-date");
const heroZone = document.getElementById("hero-zone");

const localTime = document.getElementById("local-time");
const currentLocation = document.getElementById("current-location");

function formatTime(date, timeZone) {
    return new Intl.DateTimeFormat("pt-BR", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    }).format(date);
}

function formatDate(date, timeZone) {
    return new Intl.DateTimeFormat("pt-BR", {
        timeZone,
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    }).format(date);
}

function getHour(date, timeZone) {
    return Number(
        new Intl.DateTimeFormat("en-US", {
            timeZone,
            hour: "numeric",
            hour12: false
        }).format(date)
    );
}

function getDayStatus(date, timeZone) {
    const hour = getHour(date, timeZone);

    return hour >= 6 && hour < 18
        ? {
            text: "Dia",
            className: "day"
        }
        : {
            text: "Noite",
            className: "night"
        };
}

function saveCities() {
    localStorage.setItem(
        "worldClockCities",
        JSON.stringify(cities)
    );
}

function renderCities() {
    clockGrid.innerHTML = "";

    cityCounter.textContent =
        `${cities.length} ${cities.length === 1 ? "cidade" : "cidades"}`;

    cities.forEach((city, index) => {

        const now = new Date();

        const time = formatTime(now, city.zone);
        const date = formatDate(now, city.zone);
        const status = getDayStatus(now, city.zone);

        const card = document.createElement("article");

        card.className = "clock-card";

        card.innerHTML = `
            <div class="card-top">

                <div class="country">

                    <div class="country-icon">
                        ${city.icon}
                    </div>

                    <div>
                        <h4>${city.city}</h4>
                        <span>${city.country}</span>
                    </div>

                </div>

                <button
                    class="remove-button"
                    data-index="${index}"
                    title="Remover cidade"
                >
                    <i class="fa-solid fa-xmark"></i>
                </button>

            </div>

            <div class="time">
                ${time}
            </div>

            <div class="date">
                ${date}
            </div>

            <div class="day-status">
                <span class="day-status-dot ${status.className}"></span>
                ${status.text}
            </div>
        `;

        clockGrid.appendChild(card);
    });

    document.querySelectorAll(".remove-button").forEach(button => {

        button.addEventListener("click", () => {

            const index = Number(button.dataset.index);

            cities.splice(index, 1);

            saveCities();
            renderCities();
        });

    });
}

function updateClock() {

    const now = new Date();

    /* Horário local */

    const localZone =
        Intl.DateTimeFormat().resolvedOptions().timeZone;

    localTime.textContent =
        formatTime(now, localZone);

    currentLocation.textContent =
        localZone.replace("_", " / ");

    /* Hero */

    heroTime.textContent =
        formatTime(now, "America/Sao_Paulo");

    heroDate.textContent =
        formatDate(now, "America/Sao_Paulo");

    heroZone.textContent =
        "America/Sao_Paulo";

    /* Atualiza cards */

    document.querySelectorAll(".clock-card").forEach((card, index) => {

        const city = cities[index];

        if (!city) return;

        const timeElement = card.querySelector(".time");
        const dateElement = card.querySelector(".date");
        const statusElement = card.querySelector(".day-status");

        const status = getDayStatus(now, city.zone);

        timeElement.textContent =
            formatTime(now, city.zone);

        dateElement.textContent =
            formatDate(now, city.zone);

        statusElement.innerHTML = `
            <span class="day-status-dot ${status.className}"></span>
            ${status.text}
        `;
    });
}

/*
|--------------------------------------------------------------------------
| BANCO DE FUSOS HORÁRIOS
|--------------------------------------------------------------------------
*/

const timeZones = [
    {
        city: "Acre",
        zone: "America/Rio_Branco",
        country: "Brasil",
        icon: "🇧🇷"
    },
    {
        city: "Brasília",
        zone: "America/Sao_Paulo",
        country: "Brasil",
        icon: "🇧🇷"
    },
    {
        city: "Buenos Aires",
        zone: "America/Argentina/Buenos_Aires",
        country: "Argentina",
        icon: "🇦🇷"
    },
    {
        city: "Nova York",
        zone: "America/New_York",
        country: "Estados Unidos",
        icon: "🇺🇸"
    },
    {
        city: "Los Angeles",
        zone: "America/Los_Angeles",
        country: "Estados Unidos",
        icon: "🇺🇸"
    },
    {
        city: "Toronto",
        zone: "America/Toronto",
        country: "Canadá",
        icon: "🇨🇦"
    },
    {
        city: "Londres",
        zone: "Europe/London",
        country: "Reino Unido",
        icon: "🇬🇧"
    },
    {
        city: "Paris",
        zone: "Europe/Paris",
        country: "França",
        icon: "🇫🇷"
    },
    {
        city: "Lisboa",
        zone: "Europe/Lisbon",
        country: "Portugal",
        icon: "🇵🇹"
    },
    {
        city: "Moscou",
        zone: "Europe/Moscow",
        country: "Rússia",
        icon: "🇷🇺"
    },
    {
        city: "Dubai",
        zone: "Asia/Dubai",
        country: "Emirados Árabes",
        icon: "🇦🇪"
    },
    {
        city: "Mumbai",
        zone: "Asia/Kolkata",
        country: "Índia",
        icon: "🇮🇳"
    },
    {
        city: "Bangkok",
        zone: "Asia/Bangkok",
        country: "Tailândia",
        icon: "🇹🇭"
    },
    {
        city: "Tóquio",
        zone: "Asia/Tokyo",
        country: "Japão",
        icon: "🇯🇵"
    },
    {
        city: "Seul",
        zone: "Asia/Seoul",
        country: "Coreia do Sul",
        icon: "🇰🇷"
    },
    {
        city: "Pequim",
        zone: "Asia/Shanghai",
        country: "China",
        icon: "🇨🇳"
    },
    {
        city: "Sydney",
        zone: "Australia/Sydney",
        country: "Austrália",
        icon: "🇦🇺"
    },
    {
        city: "Auckland",
        zone: "Pacific/Auckland",
        country: "Nova Zelândia",
        icon: "🇳🇿"
    }
];

function searchCities(term) {

    const normalizedTerm =
        term
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

    const results = timeZones.filter(city => {

        const cityName =
            city.city
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");

        const countryName =
            city.country
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");

        const zoneName =
            city.zone.toLowerCase();

        return (
            cityName.includes(normalizedTerm) ||
            countryName.includes(normalizedTerm) ||
            zoneName.includes(normalizedTerm)
        );
    });

    renderSearchResults(results);
}

function renderSearchResults(results) {

    if (results.length === 0) {

        resultsSection.classList.remove("hidden");

        resultsList.innerHTML = `
            <div class="result-item">
                <div class="result-info">
                    <strong>Nenhum resultado encontrado</strong>
                    <span>Tente outro nome de cidade.</span>
                </div>
            </div>
        `;

        return;
    }

    resultsSection.classList.remove("hidden");

    resultsList.innerHTML = "";

    results.forEach(city => {

        const alreadyExists =
            cities.some(item => item.zone === city.zone);

        const item = document.createElement("div");

        item.className = "result-item";

        item.innerHTML = `
            <div class="result-info">

                <strong>
                    ${city.icon} ${city.city}
                </strong>

                <span>
                    ${city.country} • ${city.zone}
                </span>

            </div>

            <button
                ${alreadyExists ? "disabled" : ""}
                data-zone="${city.zone}"
            >
                ${
                    alreadyExists
                        ? "Adicionado"
                        : "Adicionar"
                }
            </button>
        `;

        resultsList.appendChild(item);
    });

    document.querySelectorAll(".result-item button").forEach(button => {

        button.addEventListener("click", () => {

            const city = timeZones.find(
                item => item.zone === button.dataset.zone
            );

            if (!city) return;

            if (
                cities.some(item => item.zone === city.zone)
            ) {
                return;
            }

            cities.push(city);

            saveCities();
            renderCities();

            searchInput.value = "";

            resultsSection.classList.add("hidden");
        });

    });
}

/* Pesquisa */

searchInput.addEventListener("input", event => {

    const term = event.target.value.trim();

    if (!term) {

        resultsSection.classList.add("hidden");

        return;
    }

    searchCities(term);
});

/* Botão adicionar */

document
    .getElementById("add-city-btn")
    .addEventListener("click", () => {

        searchInput.focus();

        searchInput.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

/* Inicialização */

renderCities();
updateClock();

setInterval(updateClock, 1000);