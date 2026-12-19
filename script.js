const equipment = [
    { name: "Куртка", code: "J-11", category: "Верхняя одежда", available: true, description: "Черная демисезонная куртка." },
    { name: "Футболка", code: "T-12", category: "Одежда", available: true, description: "Черная футболка." },
    { name: "Джинсы", code: "J-13", category: "Одежда", available: false, description: "Черные джинсы клеш." },
    { name: "Кроссовки", code: "S-14", category: "Обувь", available: true, description: "Чёрные кроссовки." },
    { name: "Сумка", code: "B-15", category: "Аксессуары", available: false, description: "Черная сумка." }
];

const category = document.getElementById("category");
const checkbox = document.getElementById("availableOnly");
const equipmentList = document.getElementById("equipmentList");

function getFilteredEquipment() {
    return equipment.filter(function (item) {
        return (category.value === "Все категории" ||
            item.category === category.value) &&
            (!checkbox.checked || item.available);
    });
}

function showEquipment() {
    const filtered = getFilteredEquipment();

    equipmentList.innerHTML = "";

    if (filtered.length === 0) {
        equipmentList.innerHTML =
            "<tr><td>Одежда не найдена</td></tr>";
        return;
    }

    filtered.forEach(function (item) {
        let status = item.available ? "В наличии" : "Выдано";
        let color = item.available ? "status-available" : "status-issued";

        equipmentList.innerHTML +=
            "<tr><td>" + item.name + "</td><td>" + item.code +
            "</td><td>" + item.category + "</td><td class='" + color +
            "'>" + status + "</td></tr>";
    });
}

category.addEventListener("change", showEquipment);
checkbox.addEventListener("change", showEquipment);

document.getElementById("showNames").addEventListener("click", function () {
    const filtered = getFilteredEquipment();

    if (filtered.length === 0) {
        document.getElementById("namesResult").textContent =
            "Одежда не найдена";
    } else {
        const names = filtered.map(function (item) {
            return item.name;
        });

        document.getElementById("namesResult").textContent =
            names.join(", ");
    }
});

document.getElementById("findButton").addEventListener("click", function () {
    const code = document.getElementById("code").value.trim().toUpperCase();

    const found = equipment.find(function (item) {
        return item.code === code;
    });

    if (found) {
        document.getElementById("searchResult").textContent =
            found.name + " — " + found.description;
    } else {
        document.getElementById("searchResult").textContent =
            "Товар с таким артикулом не найден";
    }
});

showEquipment();
