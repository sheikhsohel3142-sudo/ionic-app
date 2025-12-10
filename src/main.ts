import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { defineCustomElements as pwaCameraElement} from '@ionic/pwa-elements/loader';
pwaCameraElement(window);

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));
