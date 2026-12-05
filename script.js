
// Kodas sugeneruotas naudojant ChatGPT.

// Demonstraciniai vietų duomenys.
const locations = [
    {
        name: "Universiteto biblioteka",
        category: "library",
        type: "Biblioteka",
        description: "Rami aplinka individualiam mokymuisi.",
        facilities: "Wi-Fi · Elektros lizdai"
    },
    {
        name: "Senamiesčio kavinė",
        category: "cafe",
        type: "Kavinė",
        description: "Jauki vieta darbui su kompiuteriu.",
        facilities: "Wi-Fi · Kava"
    },
    {
        name: "Studentų poilsio erdvė",
        category: "other",
        type: "Kita erdvė",
        description: "Erdvė grupiniam darbui ir diskusijoms.",
        facilities: "Stalai · Sėdimos vietos"
    }
];

// Paimami reikalingi HTML elementai.
const container = document.getElementById("locations");
const categorySelect = document.getElementById("category");

// Funkcija, atvaizduojanti pasirinkto tipo vietas.
function renderLocations(category) {
    container.innerHTML = "";

    const filteredLocations = locations.filter(function (location) {
        return category === "all" ||
               location.category === category;
    });

    filteredLocations.forEach(function (location) {
        const card = document.createElement("article");
        card.className = "location-card";

        card.innerHTML = `
            <span class="tag">${location.type}</span>
            <h3>${location.name}</h3>
            <p>${location.description}</p>
            <p class="details">${location.facilities}</p>
        `;

        container.appendChild(card);
    });
}

// Pasikeitus filtro reikšmei, atnaujinamos kortelės.
categorySelect.addEventListener("change", function () {
    renderLocations(categorySelect.value);
});

// Atidarius puslapį, rodomos visos vietos.
renderLocations("all");
