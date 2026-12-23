// Site compatibility: retain previously published /grade3 bookmarks.
if (location.pathname === '/grade3' || location.pathname.startsWith('/grade3/')) {
  history.replaceState(history.state, '', '/ruchika' + location.pathname + location.search + location.hash);
}
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
