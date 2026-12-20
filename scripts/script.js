const toggle = document.getElementById('themeSwitch');
const html = document.documentElement;

function getTheme() {
    return localStorage.getItem('theme') || 
           (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function setTheme(theme) {
    html.setAttribute('data-bs-theme', theme);
    localStorage.setItem('theme', theme);
    toggle.checked = (theme === 'dark');
}

setTheme(getTheme());

toggle.addEventListener('change', () => {
    setTheme(toggle.checked ? 'dark' : 'light');
});
