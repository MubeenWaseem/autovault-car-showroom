function searchCars() {
    let searchValue = document.getElementById("searchInput").value.toLowerCase().trim();
    let cars = document.querySelectorAll(".car-card");
    let found = 0;

    cars.forEach(function(car) {
        let carName = car.getAttribute("data-name");

        if (carName.includes(searchValue)) {
            car.style.display = "block";
            found++;
        } else {
            car.style.display = "none";
        }
    });

    document.getElementById("noResults").hidden = found !== 0;
}

function filterCategory(category) {
    let cars = document.querySelectorAll(".car-card");
    let found = 0;

    cars.forEach(function(car) {
        let carCategory = car.getAttribute("data-category");

        if (category === "all" || carCategory === category) {
            car.style.display = "block";
            found++;
        } else {
            car.style.display = "none";
        }
    });

    document.getElementById("searchInput").value = "";
    document.getElementById("noResults").hidden = found !== 0;
}

function showAllCars() {
    document.getElementById("searchInput").value = "";
    filterCategory("all");
}

let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        document.getElementById("formMessage").textContent =
            "Thank you! Your message has been received.";
        contactForm.reset();
    });
}

const carSpecifications = {
    "Toyota Corolla": {
        engine: "1.6L or 1.8L petrol",
        average: "Approx. 12-16 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or CVT automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Honda Civic": {
        engine: "1.5L turbo petrol (variant dependent)",
        average: "Approx. 11-14 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "CVT automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Hyundai Tucson": {
        engine: "2.0L petrol (variant dependent)",
        average: "Approx. 9-13 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive or all-wheel drive",
        seats: "5"
    },
    "Kia Sportage": {
        engine: "2.0L petrol (variant dependent)",
        average: "Approx. 9-13 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive or all-wheel drive",
        seats: "5"
    },
    "Toyota Vitz": {
        engine: "1.0L or 1.3L petrol",
        average: "Approx. 14-18 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "CVT automatic (some versions manual)",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Porsche 911": {
        engine: "3.0L twin-turbo flat-six (many current versions)",
        average: "Approx. 8-11 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic PDK or manual (variant dependent)",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive or all-wheel drive",
        seats: "2+2"
    },
    "Mercedes-Benz E Class": {
        engine: "Engine varies by model and year",
        average: "Approx. 9-14 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic",
        fuel: "Petrol or diesel (variant dependent)",
        drivetrain: "Rear-wheel drive or all-wheel drive",
        seats: "5"
    },
    "Mercedes-Benz S Class": {
        engine: "Engine varies by model and year",
        average: "Approx. 7-12 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic",
        fuel: "Petrol or diesel (variant dependent)",
        drivetrain: "Rear-wheel drive or all-wheel drive",
        seats: "5"
    },
    "Mercedes-Benz SUV": {
        engine: "Engine varies by SUV model and year",
        average: "Approx. 8-13 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic",
        fuel: "Petrol or diesel (variant dependent)",
        drivetrain: "Rear-wheel drive or all-wheel drive",
        seats: "Usually 5"
    },
    "Toyota Aqua": {
        engine: "1.5L petrol hybrid",
        average: "Approx. 20-25 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "e-CVT automatic",
        fuel: "Petrol + hybrid electric system",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "BMW M4": {
        engine: "3.0L twin-turbo inline-six petrol",
        average: "Approx. 7-10 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic or manual (variant dependent)",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive or all-wheel drive",
        seats: "4"
    },
    "Audi A6": {
        engine: "Engine varies by model and year",
        average: "Approx. 9-14 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic",
        fuel: "Petrol or diesel (variant dependent)",
        drivetrain: "Front-wheel drive or quattro all-wheel drive",
        seats: "5"
    },
    "Ferrari Amalfi": {
        engine: "3.9L twin-turbo V8 petrol",
        average: "Approx. 6-9 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "8-speed dual-clutch automatic",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive",
        seats: "2+2"
    },
    "Suzuki Swift": {
        engine: "1.2L petrol",
        average: "Approx. 14-18 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or CVT automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Nissan Dayz": {
        engine: "660cc petrol",
        average: "Approx. 18-22 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "CVT automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive or all-wheel drive",
        seats: "4"
    },
    "Lamborghini Urus": {
        engine: "4.0L twin-turbo V8 petrol",
        average: "Approx. 5-7 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "8-speed automatic",
        fuel: "Petrol",
        drivetrain: "All-wheel drive",
        seats: "5"
    },
    "Toyota Fortuner": {
        engine: "2.7L petrol or 2.8L diesel (variant dependent)",
        average: "Approx. 8-12 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or automatic",
        fuel: "Petrol or diesel",
        drivetrain: "Rear-wheel drive or four-wheel drive",
        seats: "7"
    },
    "Haval H6": {
        engine: "1.5L or 2.0L turbo petrol (variant dependent)",
        average: "Approx. 9-13 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic / DCT (variant dependent)",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive or all-wheel drive",
        seats: "5"
    },
    "Chevrolet Corvette C8": {
        engine: "6.2L naturally aspirated V8 petrol",
        average: "Approx. 7-10 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "8-speed dual-clutch automatic",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive",
        seats: "2"
    },
    "McLaren 720S": {
        engine: "4.0L twin-turbo V8 petrol",
        average: "Approx. 6-9 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "7-speed dual-clutch automatic",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive",
        seats: "2"
    },
    "Nissan GT-R": {
        engine: "3.8L twin-turbo V6 petrol",
        average: "Approx. 6-9 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "6-speed dual-clutch automatic",
        fuel: "Petrol",
        drivetrain: "All-wheel drive",
        seats: "4"
    },
    "Lamborghini Huracan": {
        engine: "5.2L naturally aspirated V10 petrol",
        average: "Approx. 5-8 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "7-speed dual-clutch automatic (variant dependent)",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive or all-wheel drive (variant dependent)",
        seats: "2"
    },
    "Honda Fit": {
        engine: "1.3L or 1.5L petrol (generation dependent)",
        average: "Approx. 16-22 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "CVT automatic or manual (market dependent)",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Volkswagen Golf GTI": {
        engine: "2.0L turbocharged four-cylinder petrol",
        average: "Approx. 10-14 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "DSG automatic or manual (model year dependent)",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Toyota Land Cruiser": {
        engine: "3.5L twin-turbo V6 petrol or 3.3L twin-turbo V6 diesel (model dependent)",
        average: "Approx. 6-10 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "10-speed automatic (newer models; varies by year)",
        fuel: "Petrol or diesel (variant dependent)",
        drivetrain: "Four-wheel drive",
        seats: "5-7 (variant dependent)"
    },

    "Honda City": {
        engine: "1.2L or 1.5L petrol",
        average: "Approx. 13-17 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "CVT automatic or manual",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Toyota Yaris": {
        engine: "1.3L or 1.5L petrol",
        average: "Approx. 13-16 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or CVT automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Hyundai Elantra": {
        engine: "2.0L petrol",
        average: "Approx. 11-14 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "6-speed automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Toyota Camry": {
        engine: "2.5L petrol or 2.5L hybrid (variant dependent)",
        average: "Approx. 10-18 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "8-speed automatic or e-CVT",
        fuel: "Petrol or hybrid",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Honda Accord": {
        engine: "1.5L turbo petrol or 2.0L hybrid (variant dependent)",
        average: "Approx. 10-14 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "CVT automatic",
        fuel: "Petrol or hybrid",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "BMW 5 Series": {
        engine: "Engine varies by model and year",
        average: "Approx. 9-13 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "8-speed automatic",
        fuel: "Petrol, diesel or plug-in hybrid",
        drivetrain: "Rear-wheel drive or all-wheel drive",
        seats: "5"
    },
    "Mercedes-Benz C Class": {
        engine: "1.5L or 2.0L turbo petrol (variant dependent)",
        average: "Approx. 10-14 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "9-speed automatic",
        fuel: "Petrol or diesel (variant dependent)",
        drivetrain: "Rear-wheel drive or all-wheel drive",
        seats: "5"
    },
    "Suzuki Jimny": {
        engine: "1.5L petrol",
        average: "Approx. 11-14 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "5-speed manual or 4-speed automatic",
        fuel: "Petrol",
        drivetrain: "Four-wheel drive",
        seats: "4"
    },
    "Kia Sorento": {
        engine: "2.5L petrol or 2.2L diesel (variant dependent)",
        average: "Approx. 8-12 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic",
        fuel: "Petrol or diesel",
        drivetrain: "Front-wheel drive or all-wheel drive",
        seats: "7"
    },
    "Toyota Prado": {
        engine: "2.7L petrol or 2.8L diesel (variant dependent)",
        average: "Approx. 7-11 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Automatic",
        fuel: "Petrol or diesel",
        drivetrain: "Four-wheel drive",
        seats: "7"
    },
    "Honda HR-V": {
        engine: "1.5L petrol or 1.5L hybrid (variant dependent)",
        average: "Approx. 12-16 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "CVT automatic",
        fuel: "Petrol or hybrid",
        drivetrain: "Front-wheel drive or all-wheel drive",
        seats: "5"
    },
    "MG HS": {
        engine: "1.5L turbo petrol",
        average: "Approx. 9-12 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "7-speed dual-clutch automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "BMW X5": {
        engine: "3.0L turbo petrol or diesel (variant dependent)",
        average: "Approx. 7-11 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "8-speed automatic",
        fuel: "Petrol, diesel or plug-in hybrid",
        drivetrain: "All-wheel drive",
        seats: "5 (7 in some versions)"
    },
    "Suzuki Alto": {
        engine: "660cc petrol",
        average: "Approx. 18-24 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or AGS automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "4"
    },
    "Suzuki Cultus": {
        engine: "1.0L petrol",
        average: "Approx. 16-20 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or AGS automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Suzuki Wagon R": {
        engine: "660cc or 1.0L petrol (variant dependent)",
        average: "Approx. 17-22 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "4-5 (variant dependent)"
    },
    "Toyota Passo": {
        engine: "1.0L petrol",
        average: "Approx. 17-21 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "CVT automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Hyundai i20": {
        engine: "1.2L petrol",
        average: "Approx. 14-18 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    },
    "Mini Cooper": {
        engine: "1.5L turbo 3-cylinder petrol",
        average: "Approx. 11-15 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "7-speed dual-clutch automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "4"
    },
    "Ford Mustang GT": {
        engine: "5.0L naturally aspirated V8 petrol",
        average: "Approx. 6-9 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "6-speed manual or 10-speed automatic",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive",
        seats: "4"
    },
    "Chevrolet Camaro": {
        engine: "2.0L turbo or 6.2L V8 petrol (variant dependent)",
        average: "Approx. 6-10 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or automatic (variant dependent)",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive",
        seats: "4"
    },
    "Audi R8": {
        engine: "5.2L naturally aspirated V10 petrol",
        average: "Approx. 5-8 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "7-speed dual-clutch automatic",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive or quattro all-wheel drive",
        seats: "2"
    },
    "Aston Martin Vantage": {
        engine: "4.0L twin-turbo V8 petrol",
        average: "Approx. 6-9 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "8-speed automatic",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive",
        seats: "2"
    },
    "Toyota GR Supra": {
        engine: "2.0L turbo 4-cylinder or 3.0L turbo inline-six",
        average: "Approx. 8-12 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "8-speed automatic or manual (variant dependent)",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive",
        seats: "2"
    },
    "Mazda MX-5": {
        engine: "2.0L petrol",
        average: "Approx. 12-16 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "6-speed manual or automatic",
        fuel: "Petrol",
        drivetrain: "Rear-wheel drive",
        seats: "2"
    }
};

document.querySelectorAll(".car-card").forEach(function(car) {
    car.style.cursor = "pointer";

    car.addEventListener("click", function() {
        let carName = car.querySelector("h3").textContent.trim();
        let specs = carSpecifications[carName];

        if (specs) {
            let message =
                "CAR SPECIFICATIONS: " + carName + "\n\n" +
                "Engine: " + specs.engine + "\n" +
                "Fuel Average: " + specs.average + "\n" +
                "Mileage: " + specs.mileage + "\n" +
                "Transmission: " + specs.transmission + "\n" +
                "Fuel Type: " + specs.fuel + "\n" +
                "Drivetrain: " + specs.drivetrain + "\n" +
                "Seating Capacity: " + specs.seats + "\n\n" +
                "Note: Specifications are approximate and may differ by model year and variant.";

            alert(message);
        } else {
            alert("Specifications for " + carName + " are not available yet.");
        }
    });
});

document.querySelectorAll(".car-card img").forEach(function(img) {
    img.addEventListener("error", function() {
        let card = img.closest(".car-card");
        let category = (card && card.getAttribute("data-category")) || "sedan";
        img.onerror = null;
        img.src = "images/placeholder-" + category + ".svg";
    });
});
