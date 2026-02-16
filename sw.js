self.addEventListener("install", e => {
    e.waitUntil(
        caches.open("greenwarden").then(cache => {
            return cache.addAll(["index.html", "logo.png"]);
        })
    );
});
