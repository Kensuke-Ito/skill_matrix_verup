import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from '@app/modules/app.module';
import { environment } from 'environments/environment';

import { CollaboUIModule } from '@cfw-ui/cfw-ui.module';
import 'hammerjs';

if (environment.production) {
	enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule);
