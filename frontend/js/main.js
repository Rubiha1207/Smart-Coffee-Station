// Platzhalter-URL f�r die sp�tere Backend-Anbindung
const NODE_RED_URL = "http://localhost:1880";

// Testdaten f�r die Bestell-Warteschlange
let testOrders = [
    { id: 1, name: "Lara", drink: "Espresso", status: "In Zubereitung" },
    { id: 2, name: "Rubiha", drink: "Kaffee", status: "Wartend" }
];

// Testdaten f�r Vorr�te & Preis
let testSystem = {
    beans: 78,
    water: 65,
    price: "14,80 EUR/kg"
};

document.addEventListener("DOMContentLoaded", () => {
    renderOrders();
    renderSystemData();

    // 1. Bestellformular absenden
    const orderForm = document.getElementById("order-form");
    if (orderForm) {                                            // pr�ft ob Formular vorhanden ist (admin und bestellseite abgrenzen)
        orderForm.addEventListener("submit", (event) => {
            event.preventDefault();                             // Verhindert dass Browser die Seite beim Absenden neu l�dt

            const nameInput = document.getElementById("customer-name");
            const drinkSelect = document.getElementById("coffee-type");

            const newOrder = {
                id: testOrders.length + 1,
                name: nameInput.value.trim() || "Gast",
                drink: drinkSelect.value,
                status: "Wartend"
            };

            testOrders.push(newOrder);
            nameInput.value = "";
            renderOrders();
        });
    }

    // 2. Test-Button: Bestellstatus weiterschalten (Wartend -> In Zubereitung -> Fertig)
    const simulateStepBtn = document.getElementById("simulate-step-btn");
    if (simulateStepBtn) {
        simulateStepBtn.addEventListener("click", () => {
            const activeIndex = testOrders.findIndex(o => o.status === "In Zubereitung");

            if (activeIndex !== -1) {
                // Laufende Bestellung abschlie�en
                testOrders[activeIndex].status = "Fertig";
                // N�chste wartende Bestellung starten
                const nextWaiting = testOrders.find(o => o.status === "Wartend");
                if (nextWaiting) {
                    nextWaiting.status = "In Zubereitung";
                }
            } else {
                // Falls gerade nichts br�ht: erste wartende Bestellung starten
                const nextWaiting = testOrders.find(o => o.status === "Wartend");
                if (nextWaiting) {
                    nextWaiting.status = "In Zubereitung";
                }
            }
            renderOrders();
        });
    }

    // 3. Test-Button auf Systemseite: Niedrigen Vorrat simulieren
    const simulateLowBtn = document.getElementById("simulate-low-btn");
    if (simulateLowBtn) {
        simulateLowBtn.addEventListener("click", () => {
            if (testSystem.beans > 20) {
                testSystem.beans = 15;
                testSystem.water = 18;
            } else {
                testSystem.beans = 78;
                testSystem.water = 65;
            }
            renderSystemData();
        });
    }
});

// Bestellliste und Stationsstatus zeichnen
function renderOrders() {
    const orderList = document.getElementById("order-list");
    const stationBadge = document.getElementById("station-badge");
    const stationText = document.getElementById("station-text");
    if (!orderList) return;

    orderList.innerHTML = "";
    let isBrewing = false;

    testOrders.forEach((order) => {
        let badgeColor = "bg-secondary";
        if (order.status === "In Zubereitung") {
            badgeColor = "bg-warning text-dark";
            isBrewing = true;
        } else if (order.status === "Fertig") {
            badgeColor = "bg-success";
        }

        const item = document.createElement("li");
        item.className = "list-group-item d-flex justify-content-between align-items-center";
        item.innerHTML = `
            <span><strong>#${order.id} ${order.name}</strong> - ${order.drink}</span>
            <span class="badge ${badgeColor}">${order.status}</span>
        `;
        orderList.appendChild(item);
    });

    if (stationBadge && stationText) {
        if (isBrewing) {
            stationBadge.className = "badge bg-warning text-dark fs-6";
            stationBadge.textContent = "Belegt";
            stationText.textContent = "Ein Kaffee wird gerade zubereitet...";
        } else {
            stationBadge.className = "badge bg-success fs-6";
            stationBadge.textContent = "Bereit";
            stationText.textContent = "Maschine ist bereit & Becher erkannt.";
        }
    }
}

// Vorratsbalken auf der Systemseite aktualisieren
function renderSystemData() {
    const beanBar = document.getElementById("bean-bar");
    const beanText = document.getElementById("bean-text");
    const waterBar = document.getElementById("water-bar");
    const waterText = document.getElementById("water-text");
    const priceEl = document.getElementById("coffee-price");

    if (!beanBar) return;

    beanBar.style.width = testSystem.beans + "%";
    beanBar.textContent = testSystem.beans + " %";
    beanText.textContent = testSystem.beans + " %";
    if (testSystem.beans <= 20) {
        beanBar.className = "progress-bar bg-danger";
    } else {
        beanBar.className = "progress-bar bg-success";
    }

    waterBar.style.width = testSystem.water + "%";
    waterBar.textContent = testSystem.water + " %";
    waterText.textContent = testSystem.water + " %";
    if (testSystem.water <= 20) {
        waterBar.className = "progress-bar bg-danger";
    } else {
        waterBar.className = "progress-bar bg-info";
    }

    if (priceEl) priceEl.textContent = testSystem.price;
}