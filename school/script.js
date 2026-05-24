function checkSchool() {

    var age = Number(document.getElementById("age").value);

    var result = document.getElementById("result");

    if (age >= 2 && age <= 4) {

        result.innerHTML = "🏫 Nursery School";

    }

    else if (age >= 5 && age <= 11) {

        result.innerHTML = "📘 Primary School";

    }

    else if (age >= 12 && age <= 16) {

        result.innerHTML = "🎓 Secondary School";

    }

    else if (age >= 17 && age <= 18) {

        result.innerHTML = "📚 College / Sixth Form";

    }

    else if (age >= 19 && age <= 30) {

        result.innerHTML = "🏛️ University";

    }

    else if (age < 2) {

        result.innerHTML = "👶 Too young for school";

    }

    else {

        result.innerHTML = "❌ Please enter a valid age";

    }

}