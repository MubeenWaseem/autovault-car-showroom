// Search cars by name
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

// Filter cars by category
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

// Show all cars again
function showAllCars() {
    document.getElementById("searchInput").value = "";
    filterCategory("all");
}

// Simple contact form response (does not send an email)
let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        document.getElementById("formMessage").textContent =
            "Thank you! Your message has been received.";
        contactForm.reset();
    });
}


// Car specifications shown when a visitor clicks a car card.
// Figures are approximate and can vary by model year and variant.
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
    "Toyota Vitz": {
        engine: "1.2L petrol",
        average: "Approx. 14-18 km/L",
        mileage: "Depends on the individual car's usage and condition",
        transmission: "Manual or CVT automatic",
        fuel: "Petrol",
        drivetrain: "Front-wheel drive",
        seats: "5"
    }
    ,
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
    }

};

// Make every car box clickable and display its specifications.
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
