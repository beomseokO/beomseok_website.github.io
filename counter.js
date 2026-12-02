const key = 'mock-ad:' + (location.pathname.split('/').pop() || 'index.html');
const output = document.querySelector('#count');
function show(){output.textContent = 'Clicks in this browser: ' + (localStorage.getItem(key) || '0');}
document.querySelector('#ad').addEventListener('click', () => {localStorage.setItem(key, String(Number(localStorage.getItem(key)||0)+1)); show();}); show();