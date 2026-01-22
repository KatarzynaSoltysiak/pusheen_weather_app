import { renderHome } from './pages/home.js';
import { renderForecast } from './pages/forecast.js';

const routes = {
  '/': renderHome,
  '/forecast': renderForecast
};

export function initRouter() {
  window.addEventListener('hashchange', render);
  render();
}

function render() {
  const app = document.getElementById('app');
  const path = location.hash.replace('#', '') || '/';

  const page = routes[path];
  app.innerHTML = '';

  if (page) {
    page(app);
  } else {
    app.innerHTML = '<h2>404 – nie znaleziono strony</h2>';
  }
}
