const now = Date.now();

// helper to create future/past times in hours offset
function hoursFromNow(h) {
  return new Date(now + h * 60 * 60 * 1000).toISOString();
}

const auctions = [
  // Scheduled (no countdown)
  {
    id: 1,
    vehicleName: "2026 Mercedes-Benz S-Class AMG",
    vehicleImage:
      "https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&w=1200",
    basePrice: 120000,
    status: "scheduled",
    startTime: hoursFromNow(48),
    endTime: hoursFromNow(52),
    description: "Luxury executive sedan with full dealer service history."
  },
  {
    id: 2,
    vehicleName: "2026 Range Rover Sport Autobiography",
    vehicleImage:
      "https://images.pexels.com/photos/210019/pexels-photo-210019.jpeg?auto=compress&cs=tinysrgb&w=1200",
    basePrice: 135000,
    status: "scheduled",
    startTime: hoursFromNow(72),
    endTime: hoursFromNow(76),
    description: "Top-spec SUV with panoramic roof and off-road package."
  },

  // Upcoming (countdown to start)
  {
    id: 3,
    vehicleName: "2025 Tesla Model S Plaid",
    vehicleImage:
      "https://images.pexels.com/photos/799443/pexels-photo-799443.jpeg?auto=compress&cs=tinysrgb&w=1200",
    basePrice: 98000,
    status: "upcoming",
    startTime: hoursFromNow(2),
    endTime: hoursFromNow(6),
    description: "Tri-motor performance EV with full self-driving capability."
  },
  {
    id: 4,
    vehicleName: "2025 BMW M3 Competition",
    vehicleImage:
      "https://images.pexels.com/photos/1402788/pexels-photo-1402788.jpeg?auto=compress&cs=tinysrgb&w=1200",
    basePrice: 89000,
    status: "upcoming",
    startTime: hoursFromNow(5),
    endTime: hoursFromNow(9),
    description: "Track-ready sedan with carbon package and sports exhaust."
  },
  {
    id: 5,
    vehicleName: "2025 Ford Mustang GT Premium",
    vehicleImage:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQunCt1gSdXZ5LrRUjimpuO4GTrIXSfAq-BKA&s",
    basePrice: 55000,
    status: "upcoming",
    startTime: hoursFromNow(1),
    endTime: hoursFromNow(4),
    description: "V8 coupe with performance pack and active exhaust."
  },

  // Live (countdown to end)
  {
    id: 6,
    vehicleName: "2024 Porsche 911 Carrera 4S",
    vehicleImage:
      "https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg?auto=compress&cs=tinysrgb&w=1200",
    basePrice: 145000,
    status: "live",
    startTime: hoursFromNow(-1),
    endTime: hoursFromNow(1),
    description: "All-wheel drive sports coupe, ceramic brakes, sports chrono."
  },
  {
    id: 7,
    vehicleName: "2024 Audi RS6 Avant Performance",
    vehicleImage:
      "https://images.pexels.com/photos/1149831/pexels-photo-1149831.jpeg?auto=compress&cs=tinysrgb&w=1200",
    basePrice: 130000,
    status: "live",
    startTime: hoursFromNow(-2),
    endTime: hoursFromNow(0.5),
    description: "High-performance wagon with carbon optics and RS exhaust."
  },

  // Completed (no countdown)
  {
    id: 8,
    vehicleName: "2023 Toyota Land Cruiser Heritage",
    vehicleImage:
      "https://images.pexels.com/photos/112452/pexels-photo-112452.jpeg?auto=compress&cs=tinysrgb&w=1200",
    basePrice: 95000,
    status: "completed",
    startTime: hoursFromNow(-48),
    endTime: hoursFromNow(-44),
    description: "Legendary off-roader with heritage package and low mileage."
  },
  {
    id: 9,
    vehicleName: "2023 Honda Civic Type R",
    vehicleImage:
      "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQ8M2VFl-FXJaboFIuo1xjwycjnxL544ctw_jqDtsueafUjjwtGG3ymsEcaITo1GigNIOvJEjBk",
    basePrice: 45000,
    status: "completed",
    startTime: hoursFromNow(-24),
    endTime: hoursFromNow(-20),
    description: "Hot hatch with manual transmission and track-tuned chassis."
  }
];

export default auctions;


