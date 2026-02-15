'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "8912033813d6c82c454be335ce6456de",
"assets/AssetManifest.bin.json": "57013dc73d16a193c7f355e001a8592e",
"assets/AssetManifest.json": "52a28dc35e14ff90ee37187e8ee5cc9c",
"assets/assets/images/2025-12-16%252012.00.16.jpg": "866e4bc05bd77dce22c6c36bd8f6d823",
"assets/assets/images/2025-12-16%252012.03.53.jpg": "25d6c31bb59a27a4babd94d2db78a1f1",
"assets/assets/images/a.png": "018ef711dd5c040590e4c07a5e10bb0e",
"assets/assets/images/affiche_barabu.png": "5f353b1f9dfcaba2ff3f46fdb869c7c2",
"assets/assets/images/archives.png": "9677536ffab44a045e69f0bdae25075b",
"assets/assets/images/archives2.png": "02e2c479878469dc473ca5caca32994d",
"assets/assets/images/archives3.png": "06096cecfd1873fa2d4657ce46d1a67b",
"assets/assets/images/barabuxassidas.png": "11fd021e2410071ef1dae43ef50d546a",
"assets/assets/images/beuyiit.png": "f9d9a019d2019a41db43098147450d37",
"assets/assets/images/dioumatouba.png": "add51ae9425a623f8134ee784e0f5d34",
"assets/assets/images/diouma_touba.jpg": "3bca16797c7186a6fede38a71c51209c",
"assets/assets/images/encours.png": "35a15bd7becc287d24bf11e1198e7d75",
"assets/assets/images/font.png": "dce7c9e9768f51dfcce7db70756f0f8e",
"assets/assets/images/goudi_aljumah.jpg": "148a17507d80de11f442602003e04cf9",
"assets/assets/images/ICONE%2520APP%2520MN.jpg": "6ab555af11f578a88f7d58b066d55daa",
"assets/assets/images/khalif_bayefall.jpg": "0b26533cca51e91674e49972dae15f8a",
"assets/assets/images/logo.png": "4841aec93c0b3f553929e32459f042df",
"assets/assets/images/mahanrif.jpg": "7df0bd7d1b7b85abae32054b2f3fb7df",
"assets/assets/images/mbacke_balla.jpg": "796a5879e8bf54a5849bcfeaa0f64b0b",
"assets/assets/images/membres.jpg": "0a615a10b1465cc0d17ccb4a2a083453",
"assets/assets/images/serignebi.jpg": "8e1c25b3212112c7b1214f3dd81c040d",
"assets/assets/images/serigne_ndour.JPG": "fa268eaae0403311ef7319ab12ba772e",
"assets/assets/images/serinbi.jpg": "46bacf1f720b55c1b1b6b664f89e805e",
"assets/assets/images/shoot.png": "540852656fc60b596eb1e5cda4b73bbc",
"assets/assets/images/structure_bg.png": "4cf0f1331ac1eb3a367022c5a1e03d0c",
"assets/assets/images/touba.jpg": "f22376bdf129f7c6b7de71b5b493ba7d",
"assets/assets/images/toure_balla.png": "0898a9ab138e2c22f89af95092521cb8",
"assets/assets/images/Union.png": "bf282d6c0219b98f9f2812b943130519",
"assets/assets/images/Vector.png": "80e6b065f2cf5590d8607e1ecf06a23f",
"assets/assets/images/wave.png": "25ce946d26c7bcf88e9ddf2f249053ca",
"assets/assets/svg/calendar.svg": "2cbdbfc9c5fdaa071c66a9e3a4e0d73e",
"assets/assets/svg/chat-bot.svg": "66b46de6a0e56e3744c29144d4102fd9",
"assets/assets/svg/chatbot-solid.svg": "63d99f3c650c60a7bb2fa777cf714fcc",
"assets/assets/svg/home.svg": "db35835561509d8c55a8ae6f702a5a6b",
"assets/assets/svg/minaret.svg": "10514844e81047968354320ea1479009",
"assets/assets/svg/profile.svg": "92a43e4343b7d44f0b051486e2a055c6",
"assets/assets/svg/setting.svg": "54f274759ef70e69960a41a03222ad7c",
"assets/assets/svg/Union.png": "bf282d6c0219b98f9f2812b943130519",
"assets/FontManifest.json": "3ddd9b2ab1c2ae162d46e3cc7b78ba88",
"assets/fonts/MaterialIcons-Regular.otf": "6b594bb381176faaff1c4db91b1b212e",
"assets/NOTICES": "23fd2e60d0aeba253fbcfeba8812f222",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.css": "5a8d0222407e388155d7d1395a75d5b9",
"assets/packages/flutter_inappwebview/assets/t_rex_runner/t-rex.html": "16911fcc170c8af1c5457940bd0bf055",
"assets/packages/flutter_inappwebview_web/assets/web/web_support.js": "509ae636cfdd93e49b5a6eaf0f06d79f",
"assets/packages/font_awesome_flutter/lib/fonts/fa-brands-400.ttf": "15d54d142da2f2d6f2e90ed1d55121af",
"assets/packages/font_awesome_flutter/lib/fonts/fa-regular-400.ttf": "262525e2081311609d1fdab966c82bfc",
"assets/packages/font_awesome_flutter/lib/fonts/fa-solid-900.ttf": "269f971cec0d5dc864fe9ae080b19e23",
"assets/packages/youtube_player_flutter/assets/speedometer.webp": "50448630e948b5b3998ae5a5d112622b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "6cfe36b4647fbfa15683e09e7dd366bc",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "ba4a8ae1a65ff3ad81c6818fd47e348b",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "2fc6136518398659fb3212f5a0f0c901",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "88c08726e4eec86ff42d8d576385fa3b",
"/": "88c08726e4eec86ff42d8d576385fa3b",
"main.dart.js": "0839b3fb8de65944520e08c83c12cce5",
"manifest.json": "62755868a8ae32164bd364084d219864",
"version.json": "86eee0b121a378b1fc8e89c23b9b7514"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
