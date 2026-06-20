// AutoRoute - Main JavaScript File
// Interactive functionality for the transport discovery platform

class AutoRouteApp {
    constructor() {
        this.map = null;
        this.autoMarkers = [];
        this.currentLocation = [28.6139, 77.2090]; // Default to Delhi
        this.routeData = [];
        this.init();
    }

    init() {
        this.initializeAnimations();
        this.initializeMap();
        this.generateRouteData();
        this.setupEventListeners();
        this.initializeScrollReveal();
        this.startCounterAnimation();
    }

    initializeAnimations() {
        // Initialize Typed.js for hero text
        if (document.getElementById('typed-text')) {
            new Typed('#typed-text', {
                strings: ['Shared Autos', 'Local Cabs', 'Transport Routes', 'Your Commute'],
                typeSpeed: 80,
                backSpeed: 50,
                backDelay: 2000,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        }
    }

    initializeMap() {
        // Initialize Leaflet map
        if (document.getElementById('map')) {
            this.map = L.map('map').setView(this.currentLocation, 15);
            
            // Add tile layer
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '© OpenStreetMap contributors'
            }).addTo(this.map);

            // Add current location marker
            L.marker(this.currentLocation, {
                icon: L.divIcon({
                    className: 'current-location-marker',
                    html: '<div style="background: #0D4F4C; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 10px rgba(0,0,0,0.3);"></div>',
                    iconSize: [20, 20],
                    iconAnchor: [10, 10]
                })
            }).addTo(this.map).bindPopup('Your Location');

            // Add auto markers
            this.addAutoMarkers();
        }
    }

    addAutoMarkers() {
        // Generate random auto locations around current position
        const autoLocations = this.generateAutoLocations();
        
        autoLocations.forEach((location, index) => {
            const marker = L.marker(location, {
                icon: L.divIcon({
                    className: 'auto-marker',
                    html: `<div style="background: #FF6B35; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 10px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; font-size: 14px;">🚗</div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                })
            }).addTo(this.map);

            // Add popup with auto information
            const autoInfo = this.generateAutoInfo(index);
            marker.bindPopup(this.createAutoPopup(autoInfo));
            
            this.autoMarkers.push(marker);
        });
    }

    generateAutoLocations() {
        const locations = [];
        const baseLat = this.currentLocation[0];
        const baseLng = this.currentLocation[1];
        
        for (let i = 0; i < 8; i++) {
            const lat = baseLat + (Math.random() - 0.5) * 0.01;
            const lng = baseLng + (Math.random() - 0.5) * 0.01;
            locations.push([lat, lng]);
        }
        
        return locations;
    }

    generateAutoInfo(index) {
        const routes = [
            { from: 'Connaught Place', to: 'India Gate', distance: '2.5 km', fare: '₹20' },
            { from: 'Karol Bagh', to: 'Rajiv Chowk', distance: '4.2 km', fare: '₹25' },
            { from: 'Hauz Khas', to: 'Green Park', distance: '3.1 km', fare: '₹20' },
            { from: 'Lajpat Nagar', to: 'Nehru Place', distance: '5.8 km', fare: '₹30' },
            { from: 'Paharganj', to: 'New Delhi Station', distance: '1.8 km', fare: '₹15' },
            { from: 'South Extension', to: 'AIIMS', distance: '3.5 km', fare: '₹25' },
            { from: 'Defence Colony', to: 'Greater Kailash', distance: '2.9 km', fare: '₹20' },
            { from: 'Saket', to: 'Malviya Nagar', distance: '4.1 km', fare: '₹25' }
        ];

        const availability = Math.floor(Math.random() * 100);
        const eta = Math.floor(Math.random() * 10) + 2;
        
        return {
            ...routes[index % routes.length],
            autoNumber: `DL-${Math.floor(Math.random() * 9000) + 1000}`,
            availability,
            eta,
            type: availability > 60 ? 'Shared' : 'Private',
            driverRating: (Math.random() * 2 + 3).toFixed(1)
        };
    }

    createAutoPopup(autoInfo) {
        return `
            <div class="p-3 min-w-64">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-semibold text-gray-800">${autoInfo.autoNumber}</h3>
                    <span class="text-xs bg-${autoInfo.type === 'Shared' ? 'green' : 'blue'}-100 text-${autoInfo.type === 'Shared' ? 'green' : 'blue'}-800 px-2 py-1 rounded">${autoInfo.type}</span>
                </div>
                <div class="space-y-1 text-sm text-gray-600">
                    <div><strong>Route:</strong> ${autoInfo.from} → ${autoInfo.to}</div>
                    <div><strong>Distance:</strong> ${autoInfo.distance}</div>
                    <div><strong>Fare:</strong> ${autoInfo.fare}</div>
                    <div><strong>ETA:</strong> ${autoInfo.eta} mins</div>
                    <div><strong>Availability:</strong> ${autoInfo.availability}%</div>
                    <div><strong>Rating:</strong> ⭐ ${autoInfo.driverRating}</div>
                </div>
                <div class="mt-3 flex space-x-2">
                    <button class="flex-1 bg-teal-600 text-white px-3 py-2 rounded text-xs hover:bg-teal-700 transition-colors">
                        Track Auto
                    </button>
                    <button class="flex-1 bg-orange-500 text-white px-3 py-2 rounded text-xs hover:bg-orange-600 transition-colors">
                        Book Seat
                    </button>
                </div>
            </div>
        `;
    }

    generateRouteData() {
        const routes = [
            { from: 'Connaught Place', to: 'India Gate', distance: '2.5 km', fare: '₹20', autos: 5, availability: 85, time: '8 mins' },
            { from: 'Karol Bagh', to: 'Rajiv Chowk', distance: '4.2 km', fare: '₹25', autos: 3, availability: 60, time: '12 mins' },
            { from: 'Hauz Khas', to: 'Green Park', distance: '3.1 km', fare: '₹20', autos: 7, availability: 95, time: '10 mins' },
            { from: 'Lajpat Nagar', to: 'Nehru Place', distance: '5.8 km', fare: '₹30', autos: 4, availability: 40, time: '15 mins' },
            { from: 'Paharganj', to: 'New Delhi Station', distance: '1.8 km', fare: '₹15', autos: 6, availability: 75, time: '6 mins' },
            { from: 'South Extension', to: 'AIIMS', distance: '3.5 km', fare: '₹25', autos: 8, availability: 90, time: '11 mins' }
        ];

        this.routeData = routes;
        this.renderRouteCards();
    }

    renderRouteCards() {
        const container = document.getElementById('route-cards');
        if (!container) return;

        container.innerHTML = this.routeData.map(route => `
            <div class="bg-white rounded-xl p-6 shadow-lg card-hover scroll-reveal">
                <div class="flex justify-between items-start mb-4">
                    <div>
                        <h3 class="font-semibold text-lg text-gray-800">${route.from}</h3>
                        <p class="text-gray-600">→ ${route.to}</p>
                    </div>
                    <div class="text-right">
                        <div class="text-2xl font-bold text-teal-600">${route.fare}</div>
                        <div class="text-sm text-gray-500">${route.distance}</div>
                    </div>
                </div>
                
                <div class="space-y-3 mb-4">
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-600">Travel Time</span>
                        <span class="font-medium">${route.time}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-600">Available Autos</span>
                        <span class="font-medium">${route.autos} autos</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <span class="text-sm text-gray-600">Seat Availability</span>
                        <span class="font-medium">${route.availability}%</span>
                    </div>
                </div>
                
                <div class="mb-4">
                    <div class="availability-meter">
                        <div class="availability-indicator" style="left: ${route.availability}%"></div>
                    </div>
                    <div class="flex justify-between text-xs text-gray-500 mt-1">
                        <span>Empty</span>
                        <span>Full</span>
                    </div>
                </div>
                
                <div class="flex space-x-2">
                    <button class="flex-1 bg-teal-600 text-white py-2 px-4 rounded-lg hover:bg-teal-700 transition-colors">
                        Track Route
                    </button>
                    <button class="flex-1 bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors">
                        Book Now
                    </button>
                </div>
            </div>
        `).join('');

        // Trigger scroll reveal for new elements
        this.initializeScrollReveal();
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Remove active class from all buttons
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.classList.remove('bg-teal-500', 'text-white');
                    b.classList.add('bg-gray-100');
                });
                
                // Add active class to clicked button
                e.target.classList.remove('bg-gray-100');
                e.target.classList.add('bg-teal-500', 'text-white');
                
                // Filter routes based on selection
                this.filterRoutes(e.target.dataset.filter);
            });
        });

        // Poll options
        document.querySelectorAll('.poll-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const destination = e.currentTarget.dataset.destination;
                this.submitDemandPoll(destination);
            });
        });

        // Location search
        const locationSearch = document.getElementById('location-search');
        if (locationSearch) {
            locationSearch.addEventListener('input', (e) => {
                this.searchLocation(e.target.value);
            });
        }

        // CTA buttons
        document.querySelectorAll('button').forEach(btn => {
            if (btn.textContent.includes('Explore Routes') || 
                btn.textContent.includes('Track') || 
                btn.textContent.includes('Book')) {
                btn.addEventListener('click', () => {
                    this.showComingSoon();
                });
            }
        });
    }

    filterRoutes(filter) {
        let filteredData = [...this.routeData];
        
        switch(filter) {
            case 'shared':
                filteredData = filteredData.filter(route => route.autos >= 3);
                break;
            case 'available':
                filteredData = filteredData.filter(route => route.availability >= 70);
                break;
            case 'nearby':
                filteredData = filteredData.filter(route => parseFloat(route.distance) <= 3.0);
                break;
            default:
                filteredData = this.routeData;
        }
        
        // Update route data temporarily for rendering
        const originalData = this.routeData;
        this.routeData = filteredData;
        this.renderRouteCards();
        this.routeData = originalData;
    }

    submitDemandPoll(destination) {
        // Animate the selection
        anime({
            targets: event.currentTarget,
            scale: [1, 1.05, 1],
            duration: 300,
            easing: 'easeInOutQuad'
        });

        // Show success message
        setTimeout(() => {
            alert(`Thank you! Your demand for ${destination} has been recorded. We'll work on improving this route.`);
        }, 300);
    }

    searchLocation(query) {
        // Simulate location search
        if (query.length > 2) {
            console.log(`Searching for: ${query}`);
            // In a real app, this would make an API call to geocode the location
        }
    }

    showComingSoon() {
        alert('Coming soon! This feature is under development and will be available in the next update.');
    }

    initializeScrollReveal() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-reveal').forEach(el => {
            observer.observe(el);
        });
    }

    startCounterAnimation() {
        const counters = document.querySelectorAll('[data-count]');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };
            
            updateCounter();
        };

        // Start animation when stats section is visible
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counters.forEach(counter => {
                        animateCounter(counter);
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        });

        const statsSection = document.querySelector('.grid.grid-cols-2.md\\:grid-cols-4');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new AutoRouteApp();
});

// Add some utility functions for enhanced interactivity
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transform translate-x-full transition-transform duration-300 ${
        type === 'success' ? 'bg-green-500 text-white' : 
        type === 'error' ? 'bg-red-500 text-white' : 
        'bg-blue-500 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(full)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading states for buttons
document.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', function() {
        if (this.textContent.includes('Loading')) return;
        
        const originalText = this.textContent;
        this.textContent = 'Loading...';
        this.disabled = true;
        
        setTimeout(() => {
            this.textContent = originalText;
            this.disabled = false;
        }, 1000);
    });
});

// Simulate real-time updates
setInterval(() => {
    // Update availability percentages
    document.querySelectorAll('[data-availability]').forEach(el => {
        const currentValue = parseInt(el.textContent);
        const change = Math.floor(Math.random() * 21) - 10; // -10 to +10
        const newValue = Math.max(0, Math.min(100, currentValue + change));
        el.textContent = `${newValue}%`;
        
        // Update the availability indicator
        const indicator = el.closest('.bg-white').querySelector('.availability-indicator');
        if (indicator) {
            indicator.style.left = `${newValue}%`;
        }
    });
}, 30000); // Update every 30 seconds