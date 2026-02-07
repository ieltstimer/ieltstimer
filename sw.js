const CACHE_NAME = 'ielts-timer-v1';
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './style.css',
    './script.js',
    // Images
    './images/slide1.png',
    './images/slide2.png',
    './images/slide3.png',
    './images/slide4.png',
    './images/slide5.png',
    './images/slide6.gif',
    './images/slide7.gif',
    './images/slide8.gif',
    './images/slide9.png',
    // Sounds
    './sounds/Alarm0.mp3',
    './sounds/alarm10.mp3',
    './sounds/alarm20.mp3',
    './sounds/alarm40.mp3',
    './sounds/alarm5.mp3',
    './sounds/walarm0.mp3',
    './sounds/walarm10.mp3',
    './sounds/walarm20.mp3',
    './sounds/walarm40.mp3',
    './sounds/walarm5.mp3'
];

// Install Event
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache');
                return cache.addAll(ASSETS_TO_CACHE);
            })
    );
});

// Activate Event (Cleanup old caches)
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('Deleting old cache:', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Fetch Event
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Cache hit - return response
                if (response) {
                    return response;
                }
                return fetch(event.request);
            })
    );
});
