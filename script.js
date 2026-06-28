function calculateAge() {

    const dobInput = document.getElementById("dob").value;

    if (dobInput === "") {
        alert("Please select your Date of Birth.");
        return;
    }

    const birthDate = new Date(dobInput);
    const today = new Date();

    if (birthDate > today) {
        alert("Date of Birth cannot be in the future.");
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    // Adjust days
    if (days < 0) {
        months--;

        const previousMonth = new Date(
            today.getFullYear(),
            today.getMonth(),
            0
        );

        days += previousMonth.getDate();
    }

    // Adjust months
    if (months < 0) {
        years--;
        months += 12;
    }

    // Display main result
    document.getElementById("years").textContent = years;
    document.getElementById("months").textContent = months;
    document.getElementById("days").textContent = days;

    // Total calculations
    const diff = today - birthDate;

    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    document.getElementById("totalDays").textContent = totalDays;
    document.getElementById("totalWeeks").textContent = totalWeeks;
    document.getElementById("totalMonths").textContent = totalMonths;

    // Next Birthday
    let nextBirthday = new Date(
        today.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
    );

    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const birthdayDiff =
        Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

    document.getElementById("birthday").textContent =
        birthdayDiff + " Days";

    // Zodiac Sign
    const day = birthDate.getDate();
    const month = birthDate.getMonth() + 1;

    let zodiac = "";

    if ((month == 3 && day >= 21) || (month == 4 && day <= 19))
        zodiac = "♈ Aries";
    else if ((month == 4 && day >= 20) || (month == 5 && day <= 20))
        zodiac = "♉ Taurus";
    else if ((month == 5 && day >= 21) || (month == 6 && day <= 20))
        zodiac = "♊ Gemini";
    else if ((month == 6 && day >= 21) || (month == 7 && day <= 22))
        zodiac = "♋ Cancer";
    else if ((month == 7 && day >= 23) || (month == 8 && day <= 22))
        zodiac = "♌ Leo";
    else if ((month == 8 && day >= 23) || (month == 9 && day <= 22))
        zodiac = "♍ Virgo";
    else if ((month == 9 && day >= 23) || (month == 10 && day <= 22))
        zodiac = "♎ Libra";
    else if ((month == 10 && day >= 23) || (month == 11 && day <= 21))
        zodiac = "♏ Scorpio";
    else if ((month == 11 && day >= 22) || (month == 12 && day <= 21))
        zodiac = "♐ Sagittarius";
    else if ((month == 12 && day >= 22) || (month == 1 && day <= 19))
        zodiac = "♑ Capricorn";
    else if ((month == 1 && day >= 20) || (month == 2 && day <= 18))
        zodiac = "♒ Aquarius";
    else
        zodiac = "♓ Pisces";

    document.getElementById("zodiac").textContent = zodiac;
}