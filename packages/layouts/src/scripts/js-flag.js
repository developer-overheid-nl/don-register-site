// Marks that JavaScript is available, so styles can tell the no-JS fallbacks apart (`html.js`).
// An external file instead of an inline script, so it works with a strict Content-Security-Policy.
document.documentElement.classList.add("js");
