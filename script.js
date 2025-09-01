function scrollToCalculator() {
    document.getElementById('calculator').scrollIntoView({ behavior: 'smooth' });
}

function calculateDates() {
    const matingDateInput = document.getElementById("matingDate").value;
    const resultsDiv = document.getElementById("results");

    if (!matingDateInput) {
        resultsDiv.innerHTML = "Вкажіть дату злучки!";
        return;
    }

    const matingDate = new Date(matingDateInput);
    const gestationDays = 31;
    const weaningDays = 28;

    const birthDate = new Date(matingDate);
    birthDate.setDate(birthDate.getDate() + gestationDays);

    const weaningDate = new Date(birthDate);
    weaningDate.setDate(weaningDate.getDate() + weaningDays);

    resultsDiv.innerHTML = `
        🍼 Очікувана дата народження: ${birthDate.toLocaleDateString()}<br>
        🐇 Очікувана дата відлучення: ${weaningDate.toLocaleDateString()}
    `;
}
