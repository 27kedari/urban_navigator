document.addEventListener('DOMContentLoaded', () => {
    const profileToggle = document.getElementById('profileToggle');
    const profileDropdown = document.getElementById('profileDropdown');
    const closeGeminiModal = document.getElementById('closeGeminiModal');
    const geminiModal = document.getElementById('geminiModal');
    const contentContainer = document.getElementById('contentContainer');
    const navLinks = document.querySelectorAll('.sidebar .nav-item a');
    const citySelectionLink = document.getElementById('citySelectionLink');
    const analyticsLink = document.getElementById('analyticsLink');

    // --- City Data for Map & Routes (Simulated) ---
    const cityData = {
        "vijayawada": {
            name: "Vijayawada",
            mapImage: "https://images.unsplash.com/photo-1624462773539-7a3b3e2b2c1b?auto=format&fit=crop&q=80&w=800&h=600",
            places: [
                { name: "Kanaka Durga Temple", type: "Temple", coordinates: "16.5247° N, 80.6186° E", image: "https://images.unsplash.com/photo-1624462773539-7a3b3e2b2c1b?auto=format&fit=crop&q=80&w=150&h=100" },
                { name: "Prakasam Barrage", type: "Dam/Bridge", coordinates: "16.5139° N, 80.6092° E", image: "https://images.unsplash.com/photo-1614271810842-012b1b1b1b1b?auto=format&fit=crop&q=80&w=150&h=100" },
                { name: "Bhavani Island", type: "Recreation", coordinates: "16.5152° N, 80.6305° E", image: "https://images.unsplash.com/photo-1614271810842-012b1b1b1b1b?auto=format&fit=crop&q=80&w=150&h=100" }
            ]
        },
        "visakhapatnam": {
            name: "Visakhapatnam",
            mapImage: "https://images.unsplash.com/photo-1620525695277-21a44e54e4c2?auto=format&fit=crop&q=80&w=800&h=600",
            places: [
                { name: "RK Beach", type: "Beach", coordinates: "17.7126° N, 83.3323° E", image: "https://images.unsplash.com/photo-1620525695277-21a44e54e4c2?auto=format&fit=crop&q=80&w=150&h=100" },
                { name: "Kailasagiri", type: "Hill Park", coordinates: "17.7473° N, 83.3512° E", image: "https://images.unsplash.com/photo-1614271810842-012b1b1b1b1b?auto=format&fit=crop&q=80&w=150&h=100" },
                { name: "Submarine Museum", type: "Museum", coordinates: "17.7130° N, 83.3330° E", image: "https://images.unsplash.com/photo-1614271810842-012b1b1b1b1b?auto=format&fit=crop&q=80&w=150&h=100" }
            ]
        },
        "hyderabad": {
            name: "Hyderabad",
            mapImage: "https://images.unsplash.com/photo-1596700816828-450f6120155b?auto=format&fit=crop&q=80&w=800&h=600",
            places: [
                { name: "Charminar", type: "Monument", coordinates: "17.3616° N, 78.4747° E", image: "https://images.unsplash.com/photo-1596700816828-450f6120155b?auto=format&fit=crop&q=80&w=150&h=100" },
                { name: "Golconda Fort", type: "Fort", coordinates: "17.3833° N, 78.4011° E", image: "https://images.unsplash.com/photo-1614271810842-012b1b1b1b1b?auto=format&fit=crop&q=80&w=150&h=100" },
                { name: "Ramoji Film City", type: "Film Studio", coordinates: "17.2519° N, 78.6917° E", image: "https://images.unsplash.com/photo-1614271810842-012b1b1b1b1b?auto=format&fit=crop&q=80&w=150&h=100" }
            ]
        },
        "tirupati": {
            name: "Tirupati",
            mapImage: "https://images.unsplash.com/photo-1628172935277-b9c1d1d1a1b1?auto=format&fit=crop&q=80&w=800&h=600",
            places: [
                { name: "Sri Venkateswara Temple", type: "Temple", coordinates: "13.6833° N, 79.3499° E", image: "https://images.unsplash.com/photo-1628172935277-b9c1d1d1a1b1?auto=format&fit=crop&q=80&w=150&h=100" },
                { name: "Sri Govindaraja Swamy Temple", type: "Temple", coordinates: "13.6500° N, 79.4100° E", image: "https://images.unsplash.com/photo-1614271810842-012b1b1b1b1b?auto=format&fit=crop&q=80&w=150&h=100" }
            ]
        },
        "guntur": {
            name: "Guntur",
            mapImage: "https://images.unsplash.com/photo-1605370356586-b4a1f5f2d2b2?auto=format&fit=crop&q=80&w=800&h=600",
            places: [
                { name: "Uppalapadu Bird Sanctuary", type: "Sanctuary", coordinates: "16.2000° N, 80.4500° E", image: "https://images.unsplash.com/photo-1605370356586-b4a1f5f2d2b2?auto=format&fit=crop&q=80&w=150&h=100" },
                { name: "Amaravati", type: "Historical Site", coordinates: "16.5866° N, 80.3630° E", image: "https://images.unsplash.com/photo-1614271810842-012b1b1b1b1b?auto=format&fit=crop&q=80&w=150&h=100" }
            ]
        }
    };

    // --- City Data for City Explorer (More detailed) ---
    const cityExplorerData = {
        "hyderabad": {
            name: "Hyderabad",
            tagline: "The City of Pearls, known for its rich history and delicious cuisine.",
            population: "10.0 million",
            placesFound: 3,
            places: [
                {
                    name: "Charminar",
                    rating: 4.5,
                    description: "A historic monument and mosque, iconic symbol of Hyderabad. Built in 1591 by Sultan Mohammed Quli Qutb Shah.",
                    address: "Char Kaman, Ghansi Bazaar, Hyderabad, Telangana",
                    phone: "+91-40-2457-3648",
                    hours: "Open daily: 9:30 AM - 5:30 PM",
                    tags: ["Historic", "Architecture", "Attraction", "Landmark"],
                    price: "Entry: ₹150 (Indians), ₹250 (Foreigners)",
                    image: "https://images.unsplash.com/photo-1596700816828-450f6120155b?auto=format&fit=crop&q=80&w=400&h=250"
                },
                {
                    name: "Taj Falaknuma Palace",
                    rating: 4.8,
                    description: "A luxurious 5-star heritage hotel, former palace of the Nizam of Hyderabad. Offers opulent rooms and regal dining.",
                    address: "Engine Bowli, Falaknuma, Hyderabad, Telangana 500053",
                    phone: "+91-40-6629-8585",
                    hours: "Amenities: Free Wi-Fi, Pool, Spa, Gym, Fine Dining", // Re-purposing hours for amenities
                    tags: ["Luxury Hotel", "Heritage", "5-Star"],
                    price: "Avg. Price: ₹25,000+ / night",
                    image: "https://images.unsplash.com/photo-1620525695277-21a44e54e4c2?auto=format&fit=crop&q=80&w=400&h=250"
                },
                {
                    name: "Paradise Restaurant",
                    rating: 4.4,
                    description: "A legendary restaurant famous for its authentic Hyderabadi Biryani and North Indian cuisine. A must-visit for foodies.",
                    address: "Multiple locations in Hyderabad (e.g., Secunderabad, Hitec City)",
                    phone: "+91-40-2777-4171",
                    hours: "Open daily: 11:00 AM - 11:30 PM",
                    tags: ["Biryani", "Indian Cuisine", "Casual Dining"],
                    price: "Cost for two: ₹800 - ₹1,200",
                    image: "https://images.unsplash.com/photo-1596700816828-450f6120155b?auto=format&fit=crop&q=80&w=400&h=250"
                }
            ]
        },
        "visakhapatnam": {
            name: "Visakhapatnam",
            tagline: "Major port city and industrial hub, known for beautiful beaches and steel industry.",
            population: "2.5 million",
            placesFound: 3,
            places: [
                {
                    name: "RK Beach",
                    rating: 4.4,
                    description: "Popular beach destination with beautiful coastline and recreational activities.",
                    address: "Beach Road, Visakhapatnam",
                    phone: "+91-891-250-4025",
                    hours: "Open 24 hours",
                    tags: ["Beach", "Recreation", "Family-friendly"],
                    price: "Free",
                    image: "https://images.unsplash.com/photo-1620525695277-21a44e54e4c2?auto=format&fit=crop&q=80&w=400&h=250"
                },
                {
                    name: "Daspalla Hotel",
                    rating: 4.1,
                    description: "Comfortable business hotel with modern amenities.",
                    address: "Near VUDA Park, Visakhapatnam",
                    phone: "+91-891-256-4825",
                    hours: "Business, comfortable, city center",
                    tags: ["Business", "Hotel", "Comfortable"],
                    price: "Avg. Price: ₹4,000+ / night",
                    image: "https://images.unsplash.com/photo-1620525695277-21a44e54e4c2?auto=format&fit=crop&q=80&w=400&h=250"
                },
                {
                    name: "Vizag Steel Plant",
                    rating: 4.0,
                    description: "Major steel manufacturing facility and industrial landmark.",
                    address: "Visakhapatnam",
                    phone: "N/A",
                    hours: "Industry, steel, employment",
                    tags: ["Industry", "Landmark"],
                    price: "N/A",
                    image: "https://images.unsplash.com/photo-1620525695277-21a44e54e4c2?auto=format&fit=crop&q=80&w=400&h=250"
                }
            ]
        },
        "vijayawada": {
            name: "Vijayawada",
            tagline: "The commercial hub of Andhra Pradesh, situated on the banks of the Krishna River.",
            population: "1.5 million",
            placesFound: 3,
            places: [
                {
                    name: "Kanaka Durga Temple",
                    rating: 4.6,
                    description: "A famous Hindu temple dedicated to Goddess Kanaka Durga, located on Indrakeeladri Hill.",
                    address: "Indrakeeladri, Vijayawada, Andhra Pradesh",
                    phone: "+91-866-242-3600",
                    hours: "Open daily: 4:00 AM - 9:00 PM",
                    tags: ["Temple", "Religious", "Attraction"],
                    price: "Free",
                    image: "https://images.unsplash.com/photo-1624462773539-7a3b3e2b2c1b?auto=format&fit=crop&q=80&w=400&h=250"
                },
                {
                    name: "Prakasam Barrage",
                    rating: 4.3,
                    description: "A historic road-cum-rail bridge across the Krishna River, offering scenic views.",
                    address: "Krishna River, Vijayawada, Andhra Pradesh",
                    phone: "N/A",
                    hours: "Open 24 hours",
                    tags: ["Bridge", "Landmark", "Scenic"],
                    price: "Free",
                    image: "https://images.unsplash.com/photo-1624462773539-7a3b3e2b2c1b?auto=format&fit=crop&q=80&w=400&h=250"
                },
                {
                    name: "Bhavani Island",
                    rating: 4.2,
                    description: "A large island in the Krishna River, popular for boating and recreational activities.",
                    address: "Krishna River, Vijayawada, Andhra Pradesh",
                    phone: "+91-866-254-2755",
                    hours: "Open daily: 9:00 AM - 6:00 PM",
                    tags: ["Island", "Recreation", "Boating"],
                    price: "Entry: ₹50",
                    image: "https://images.unsplash.com/photo-1624462773539-7a3b3e2b2c1b?auto=format&fit=crop&q=80&w=400&h=250"
                }
            ]
        },
        "tirupati": {
            name: "Tirupati",
            tagline: "A renowned pilgrimage city, home to the sacred Sri Venkateswara Temple.",
            population: "0.5 million",
            placesFound: 2,
            places: [
                {
                    name: "Sri Venkateswara Temple",
                    rating: 4.9,
                    description: "One of the most visited pilgrimage centers in the world, dedicated to Lord Venkateswara.",
                    address: "Tirumala, Tirupati, Andhra Pradesh",
                    phone: "+91-877-227-7777",
                    hours: "Open daily (Varies based on rituals)",
                    tags: ["Temple", "Pilgrimage", "Religious"],
                    price: "Free (Special entry tickets available)",
                    image: "https://images.unsplash.com/photo-1628172935277-b9c1d1d1a1b1?auto=format&fit=crop&q=80&w=400&h=250"
                },
                {
                    name: "Sri Govindaraja Swamy Temple",
                    rating: 4.5,
                    description: "An ancient Hindu Vaishnavite temple located in the heart of Tirupati city.",
                    address: "Near Railway Station, Tirupati, Andhra Pradesh",
                    phone: "+91-877-226-4555",
                    hours: "Open daily: 5:00 AM - 9:00 PM",
                    tags: ["Temple", "Religious", "Historic"],
                    price: "Free",
                    image: "https://images.unsplash.com/photo-1628172935277-b9c1d1d1a1b1?auto=format&fit=crop&q=80&w=400&h=250"
                }
            ]
        },
        "guntur": {
            name: "Guntur",
            tagline: "Known as the 'Chilli Capital of India' and a major agricultural trading center.",
            population: "0.8 million",
            placesFound: 2,
            places: [
                {
                    name: "Uppalapadu Bird Sanctuary",
                    rating: 4.0,
                    description: "A popular bird sanctuary attracting various species of migratory birds.",
                    address: "Uppalapadu Village, Guntur, Andhra Pradesh",
                    phone: "N/A",
                    hours: "Open daily: 6:00 AM - 6:00 PM",
                    tags: ["Sanctuary", "Nature", "Birds"],
                    price: "Entry: ₹20",
                    image: "https://images.unsplash.com/photo-1605370356586-b4a1f5f2d2b2?auto=format&fit=crop&q=80&w=400&h=250"
                },
                {
                    name: "Amaravati",
                    rating: 4.7,
                    description: "A historical site and former capital of the Satavahana dynasty, known for Buddhist stupas and ancient ruins.",
                    address: "Amaravati, Guntur District, Andhra Pradesh",
                    phone: "N/A",
                    hours: "Open daily: 8:00 AM - 6:00 PM",
                    tags: ["Historical Site", "Archaeology", "Buddhist"],
                    price: "Free",
                    image: "https://images.unsplash.com/photo-1605370356586-b4a1f5f2d2b2?auto=format&fit=crop&q=80&w=400&h=250"
                }
            ]
        }
    };


    // --- Gemini API Call for Description ---
    const generateMapDescription = async (cityName) => {
        const prompt = `Provide a concise and engaging description for a map of ${cityName}, highlighting its key characteristics and what makes it notable for a traveler. Keep it to about 2-3 sentences.`;
        let chatHistory = [];
        chatHistory.push({ role: "user", parts: [{ text: prompt }] });
        const payload = { contents: chatHistory };
        const apiKey = ""; // Leave as empty string for Canvas
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

        try {
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const result = await response.json();
            if (result.candidates && result.candidates.length > 0 &&
                result.candidates[0].content && result.candidates[0].content.parts &&
                result.candidates[0].content.parts.length > 0) {
                return result.candidates[0].content.parts[0].text;
            } else {
                console.error("Gemini API response structure unexpected:", result);
                return `Explore ${cityName} on the map!`;
            }
        } catch (error) {
            console.error("Error calling Gemini API:", error);
            return `Explore ${cityName} on the map!`;
        }
    };

    // --- Function to load map and routes content dynamically ---
    const loadMapAndRoutes = async (cityName = '') => {
        console.log(`[Map & Routes] Attempting to load map for city: ${cityName}`);
        const mapContentDiv = document.getElementById('mapContent');
        const mapLoadingIndicator = document.getElementById('mapLoadingIndicator');
        const mapErrorMessage = document.getElementById('mapErrorMessage');
        const mapImage = document.getElementById('mapImage');
        const mapCityName = document.getElementById('mapCityName');
        const cityDescription = document.getElementById('cityDescription');
        const placesList = document.getElementById('placesList');

        // Hide previous states and show loading
        mapContentDiv.classList.add('hidden');
        mapErrorMessage.classList.add('hidden');
        mapLoadingIndicator.classList.remove('hidden');

        const normalizedCityName = cityName.toLowerCase().trim();
        const cityInfo = cityData[normalizedCityName];

        if (cityInfo) {
            console.log(`[Map & Routes] City data found for: ${cityInfo.name}`);
            // Update map image and city name overlay
            mapImage.src = cityInfo.mapImage;
            mapImage.alt = `${cityInfo.name} Map`;
            mapCityName.textContent = cityInfo.name;

            // Generate and set city description
            cityDescription.textContent = await generateMapDescription(cityInfo.name);

            // Populate places list
            placesList.innerHTML = ''; // Clear previous places
            if (cityInfo.places.length > 0) {
                cityInfo.places.forEach(place => {
                    const placeElement = `
                        <div class="flex items-center bg-gray-50 p-3 rounded-md shadow-sm border border-gray-200">
                            <img src="${place.image}" onerror="this.onerror=null;this.src='https://placehold.co/150x100?text=Place';" alt="${place.name}" class="w-16 h-16 object-cover rounded-md mr-4 flex-shrink-0">
                            <div>
                                <p class="font-semibold text-gray-900">${place.name}</p>
                                <p class="text-sm text-gray-600">${place.type}</p>
                                <p class="text-xs text-gray-500">${place.coordinates}</p>
                            </div>
                        </div>
                    `;
                    placesList.insertAdjacentHTML('beforeend', placeElement);
                });
            } else {
                placesList.innerHTML = '<p class="text-gray-500">No popular places found for this city.</p>';
            }

            mapLoadingIndicator.classList.add('hidden');
            mapContentDiv.classList.remove('hidden');
        } else {
            console.log(`[Map & Routes] City data NOT found for: ${cityName}`);
            mapLoadingIndicator.classList.add('hidden');
            mapErrorMessage.classList.remove('hidden');
            // Reset map content to initial state if city not found
            mapImage.src = "https://images.unsplash.com/photo-1596700816828-450f6120155b?auto=format&fit=crop&q=80&w=800&h=600"; // Default map placeholder
            mapImage.alt = "Map Placeholder";
            mapCityName.textContent = "";
            cityDescription.textContent = "Enter a city name to see its details and map.";
            placesList.innerHTML = '<p class="text-gray-500">No places to display yet. Search for a city!</p>';
            mapContentDiv.classList.remove('hidden'); // Show the map content area even if empty
        }
    };

    // --- Function to render City Explorer content dynamically ---
    const renderCityExplorerContent = (cityName) => {
        console.log(`[renderCityExplorerContent] Attempting to render content for city: ${cityName}`);
        const normalizedCityName = cityName.toLowerCase().trim();
        const cityInfo = cityExplorerData[normalizedCityName];

        if (!cityInfo) {
            console.error(`[renderCityExplorerContent] No detailed city data found for: ${cityName}`);
            contentContainer.innerHTML = `
                <div class="text-red-600 p-4 bg-red-100 rounded-lg">
                    <h2 class="text-xl font-semibold mb-2">City Information Not Found</h2>
                    <p>Could not find detailed information for "${cityName}". Please select another city.</p>
                </div>
            `;
            return;
        }

        console.log(`[renderCityExplorerContent] Detailed city data found for: ${cityInfo.name}`);
        let placesHtml = '';
        cityInfo.places.forEach(place => {
            const tagsHtml = place.tags.map(tag => `<span class="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">${tag}</span>`).join('');
            placesHtml += `
                <div class="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                    <img src="${place.image}" onerror="this.onerror=null;this.src='https://placehold.co/400x250?text=Place';" alt="${place.name}" class="w-full h-48 object-cover">
                    <div class="p-4">
                        <div class="flex items-center justify-between mb-2">
                            <h4 class="text-lg font-semibold text-gray-900">${place.name}</h4>
                            <span class="flex items-center text-yellow-500 text-sm">
                                <span class="material-icons text-base">star</span> ${place.rating}
                            </span>
                        </div>
                        <p class="text-sm text-gray-600 mb-2">${place.description}</p>
                        <p class="text-xs text-gray-500 flex items-center mb-2">
                            <span class="material-icons text-sm mr-1">location_on</span> ${place.address}
                        </p>
                        <p class="text-xs text-gray-500 flex items-center mb-2">
                            <span class="material-icons text-sm mr-1">phone</span> ${place.phone}
                        </p>
                        <p class="text-xs text-green-600 font-medium flex items-center mb-4">
                            <span class="material-icons text-sm mr-1">schedule</span> ${place.hours}
                        </p>
                        <div class="flex flex-wrap gap-2 text-xs mb-4">
                            ${tagsHtml}
                        </div>
                        <div class="flex justify-between items-center">
                            <span class="text-lg font-bold text-gray-900">${place.price}</span>
                            <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm">View Details</button>
                        </div>
                    </div>
                </div>
            `;
        });

        contentContainer.innerHTML = `
            <div class="page-content p-6 flex-grow">
                <div class="flex items-center justify-between mb-4">
                    <div>
                        <h2 class="text-2xl font-semibold text-gray-900">Explore ${cityInfo.name}</h2>
                        <p class="text-gray-600 text-sm flex items-center mt-1">
                            <span class="material-icons text-sm mr-1">info</span> ${cityInfo.tagline}
                        </p>
                        <p class="text-gray-600 text-sm flex items-center mt-1">
                            <span class="material-icons text-sm mr-1">location_on</span> ${cityInfo.name} District <span class="material-icons text-sm mx-1">fiber_manual_record</span> Population: ${cityInfo.population}
                        </p>
                    </div>
                    <span class="text-sm text-gray-500 flex items-center">
                        <span class="material-icons text-base mr-1">my_location</span> Currently in ${cityInfo.name}
                    </span>
                </div>

                <div class="flex items-center justify-between mb-6">
                    <div class="relative w-full max-w-md">
                        <input type="text" placeholder="Search for restaurants, hotels, attractions, services..." class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm">
                        <span class="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">search</span>
                    </div>
                    <button class="ml-4 p-2 bg-white border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 transition-colors">
                        <span class="material-icons text-gray-600">filter_list</span>
                    </button>
                </div>

                <div class="flex flex-wrap gap-3 mb-6">
                    <button class="px-5 py-2 bg-blue-600 text-white rounded-full text-sm font-medium shadow-md hover:bg-blue-700 transition-colors">
                        <span class="material-icons text-base mr-1 align-middle">apps</span> All Places
                    </button>
                    <button class="px-5 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-300 hover:bg-gray-100 transition-colors">
                        <span class="material-icons text-base mr-1 align-middle">restaurant</span> Restaurants
                    </button>
                    <button class="px-5 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-300 hover:bg-gray-100 transition-colors">
                        <span class="material-icons text-base mr-1 align-middle">hotel</span> Hotels
                    </button>
                    <button class="px-5 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-300 hover:bg-gray-100 transition-colors">
                        <span class="material-icons text-base mr-1 align-middle">attractions</span> Attractions
                    </button>
                    <button class="px-5 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-300 hover:bg-gray-100 transition-colors">
                        <span class="material-icons text-base mr-1 align-middle">public_service</span> Public Services
                    </button>
                    <button class="px-5 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-300 hover:bg-gray-100 transition-colors">
                        <span class="material-icons text-base mr-1 align-middle">directions_bus</span> Transportation
                    </button>
                    <button class="px-5 py-2 bg-white text-gray-700 rounded-full text-sm font-medium border border-gray-300 hover:bg-gray-100 transition-colors">
                        <span class="material-icons text-base mr-1 align-middle">local_cafe</span> Cafes
                    </button>
                </div>

                <h3 class="text-xl font-semibold text-gray-900 mb-4">${cityInfo.placesFound} places found <span class="text-gray-500 text-sm">(All categories)</span></h3>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    ${placesHtml}
                </div>
            </div>
        `;
    };


    // --- Main Script Logic ---

    // Function to load content into the main container
    const loadContent = async (url) => {
        console.log(`[loadContent] Attempting to load content for URL: ${url}`);
        const urlObj = new URL(url, window.location.origin);
        const pathName = urlObj.pathname.substring(urlObj.pathname.lastIndexOf('/') + 1);

        // Special handling for city-explorer.html: render dynamically
        if (pathName === 'city-explorer.html') {
            const cityName = urlObj.searchParams.get('city');
            if (cityName) {
                console.log(`[loadContent] Detected city-explorer.html with city parameter: ${cityName}. Rendering dynamic content.`);
                renderCityExplorerContent(cityName);
                history.pushState({ path: url }, '', url);
                contentContainer.scrollTop = 0;
                return; // Exit as content is handled
            } else {
                console.warn('[loadContent] city-explorer.html loaded without a city parameter. Displaying default/error message.');
                contentContainer.innerHTML = `
                    <div class="text-center text-gray-500 py-20">
                        <span class="material-icons text-6xl mb-4">info</span>
                        <p class="text-xl">Please select a city from the City Selection page to explore its details.</p>
                    </div>
                `;
                history.pushState({ path: url }, '', url);
                contentContainer.scrollTop = 0;
                return; // Exit as content is handled
            }
        }

        // For all other HTML files, fetch their content
        try {
            console.log(`[loadContent] Fetching content from: ${url}`);
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const html = await response.text();

            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');

            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = doc.body.innerHTML;
            const pageContentDiv = tempDiv.querySelector('.page-content');

            if (pageContentDiv) {
                contentContainer.innerHTML = pageContentDiv.innerHTML;
            } else {
                // Fallback if .page-content not found, take entire body content
                contentContainer.innerHTML = doc.body.innerHTML;
            }

            history.pushState({ path: url }, '', url);
            contentContainer.scrollTop = 0;

            // IMPORTANT: Attach event listeners AFTER the content is loaded into the DOM
            if (pathName === 'map-routes.html') {
                console.log('[loadContent] Map & Routes page loaded. Attaching event listeners.');
                const citySearchInput = document.getElementById('citySearchInput');
                const searchCityButton = document.getElementById('searchCityButton');

                if (citySearchInput && searchCityButton) {
                    searchCityButton.addEventListener('click', () => {
                        console.log('[Map & Routes] Search button clicked!');
                        loadMapAndRoutes(citySearchInput.value);
                    });
                    citySearchInput.addEventListener('keypress', (e) => {
                        if (e.key === 'Enter') {
                            console.log('[Map & Routes] Enter key pressed in search input!');
                            loadMapAndRoutes(citySearchInput.value);
                        }
                    });
                    // Load a default city map when map-routes.html is first loaded
                    loadMapAndRoutes('vijayawada'); // Default city to display
                } else {
                    console.error('[Map & Routes] Map & Routes elements (input/button) not found after loading.');
                }
            } else if (pathName === 'city-selection.html') {
                console.log('[loadContent] City Selection page loaded. Attaching explore buttons listeners.');
                const exploreButtons = contentContainer.querySelectorAll('.explore-btn');
                exploreButtons.forEach(button => {
                    button.addEventListener('click', (event) => {
                        event.preventDefault(); // Prevent default link behavior
                        const cityName = event.currentTarget.dataset.city;
                        console.log(`[City Selection] Explore button clicked for city: ${cityName}`);
                        // Navigate to city-explorer.html with city name as parameter
                        loadContent(`city-explorer.html?city=${encodeURIComponent(cityName)}`);
                        setActiveLink('city-explorer.html'); // Set City Explorer as active
                    });
                });
            }


        } catch (error) {
            console.error('[loadContent] Error loading content:', error);
            contentContainer.innerHTML = `
                <div class="text-red-600 p-4 bg-red-100 rounded-lg">
                    <h2 class="text-xl font-semibold mb-2">Error Loading Page</h2>
                    <p>Could not load the content for this page. Please ensure the file exists and try again.</p>
                    <p class="text-sm text-red-500 mt-2">Details: ${error.message}</p>
                </div>
            `;
        }
    };

    // Function to set active navigation link
    const setActiveLink = (currentPath) => {
        navLinks.forEach(link => {
            link.classList.remove('active', 'text-blue-600', 'bg-blue-50');
            link.classList.add('text-gray-700', 'hover:bg-blue-50', 'hover:text-blue-600');

            // Special handling for city-explorer.html when accessed via explore button
            if (currentPath.startsWith('city-explorer.html')) {
                if (link.getAttribute('href') === 'city-explorer.html') {
                    link.classList.add('active', 'text-blue-600', 'bg-blue-50');
                    link.classList.remove('text-gray-700', 'hover:bg-blue-50', 'hover:text-blue-600');
                }
            } else if (link.getAttribute('href') === currentPath) {
                link.classList.add('active', 'text-blue-600', 'bg-blue-50');
                link.classList.remove('text-gray-700', 'hover:bg-blue-50', 'hover:text-blue-600');
            }
        });
    };

    // Handle initial page load based on URL or default to city-selection.html
    const initialPath = window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1);
    if (initialPath && initialPath !== 'index.html' && initialPath !== '') {
        loadContent(window.location.href); // Pass full URL to handle parameters
        // Adjusted to handle cases like city-explorer.html?city=Hyderabad
        setActiveLink(initialPath.split('?')[0]);
    } else {
        loadContent('city-selection.html');
        setActiveLink('city-selection.html');
    }

    // Event listener for sidebar navigation clicks
    navLinks.forEach(link => {
        // Check if the link is the 'City Selection' or 'Analytics' link
        if (link.id === 'citySelectionLink' || link.id === 'analyticsLink') {
            link.addEventListener('click', (event) => {
                // Allow default navigation for these links (full page reload)
                // No event.preventDefault() here
                console.log(`${link.id} clicked - allowing default navigation.`);
            });
        } else {
            link.addEventListener('click', (event) => {
                event.preventDefault(); // Prevent default link behavior (full page reload) for other links
                const targetUrl = event.currentTarget.getAttribute('href');
                setActiveLink(targetUrl); // Set active link immediately
                loadContent(targetUrl); // Then load content dynamically
            });
        }
    });

    // Handle browser back/forward buttons
    window.addEventListener('popstate', (event) => {
        // Use event.state.path if available, otherwise fallback to current URL
        const path = event.state && event.state.path ? event.state.path : window.location.href;
        loadContent(path);
        // Adjusted to handle cases like city-explorer.html?city=Hyderabad
        setActiveLink(path.split('?')[0].substring(path.split('?')[0].lastIndexOf('/') + 1));
    });

    // Toggle profile dropdown
    if (profileToggle) {
        profileToggle.addEventListener('click', function () {
            profileDropdown.classList.toggle('hidden');
        });

        document.addEventListener('click', function (event) {
            if (!profileToggle.contains(event.target) && !profileDropdown.contains(event.target)) {
                profileDropdown.classList.add('hidden');
            }
        });
    }

    // Modal close
    if (closeGeminiModal) {
        closeGeminiModal.addEventListener('click', function () {
            if (geminiModal) {
                geminiModal.classList.add('hidden');
            }
        });
    }
});
