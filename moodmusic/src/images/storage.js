export function saveLastMood(mood) {
    localStorage.setItem("lastMood", mood);
}

export function getLastMood() {
    return localStorage.getItem("lastMood");
}