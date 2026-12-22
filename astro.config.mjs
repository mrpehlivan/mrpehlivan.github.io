import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://arifpehlivan.com',
  integrations: [sitemap()],
  // Send URLs from the old Hugo site to the home page.
  redirects: {
    '/about': '/',
    '/tr': '/',
    '/page/2': '/',
    '/posts': '/',
    '/posts/page/2': '/',
    '/tags': '/',
    '/categories': '/',
    '/posts/play-with-github-actions': '/',
    '/posts/react-docker': '/',
    '/posts/adding-paypal-donate-button': '/',
    '/posts/arif-pehlivan-com': '/',
    '/posts/spring-boot-example': '/',
    '/posts/stream': '/',
    '/posts/tasarim-kaliplari': '/',
    '/posts/react-login': '/',
    '/posts/optional': '/',
    '/posts/completable-future': '/',
    '/posts/vuejs': '/',
    '/en/about': '/en/',
    '/en/posts': '/en/',
    '/en/posts/empty': '/en/',
  },
});
