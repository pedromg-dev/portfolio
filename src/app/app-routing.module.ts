import { inject, NgModule } from '@angular/core';
import {
  CanActivateFn,
  provideRouter,
  Router,
  RouterModule,
  Routes,
  withEnabledBlockingInitialNavigation,
  withInMemoryScrolling,
  withViewTransitions
} from '@angular/router';
import { detectLang, getServicesSlug, isLang } from './i18n.service';
import { LandingHubComponent } from './landing-hub/landing-hub.component';
import { HomeComponent } from './home/home.component';
import { CustomWebsitesComponent } from './custom-websites/custom-websites.component';
import { LegalComponent } from './legal/legal.component';
import { LocalLandingComponent } from './local-landing/local-landing.component';

const redirectToDetectedLang: CanActivateFn = () =>
  inject(Router).createUrlTree(['/', detectLang()]);

const validLangGuard: CanActivateFn = (route) =>
  isLang(route.paramMap.get('lang'))
    ? true
    : inject(Router).createUrlTree(['/', detectLang()]);

const redirectLegacyCustomWebsites: CanActivateFn = (route) => {
  const langParam = route.parent?.paramMap.get('lang');
  const lang = isLang(langParam) ? langParam : detectLang();
  return inject(Router).createUrlTree(['/', lang, getServicesSlug(lang)]);
};

const esOnlyLocalGuard: CanActivateFn = (route) => {
  const langParam = route.parent?.paramMap.get('lang');
  return langParam === 'es'
    ? true
    : inject(Router).createUrlTree(['/', 'en', 'request-website']);
};

const alicanteEsGuard: CanActivateFn = (route) => {
  const langParam = route.parent?.paramMap.get('lang');
  return langParam === 'es'
    ? true
    : inject(Router).createUrlTree(['/', 'en', 'web-design-alicante']);
};

const alicanteEnGuard: CanActivateFn = (route) => {
  const langParam = route.parent?.paramMap.get('lang');
  return langParam === 'en'
    ? true
    : inject(Router).createUrlTree(['/', 'es', 'diseno-web-alicante']);
};

const routes: Routes = [
  { path: '', pathMatch: 'full', canActivate: [redirectToDetectedLang], component: LandingHubComponent },
  {
    path: ':lang',
    canActivate: [validLangGuard],
    children: [
      { path: '', component: LandingHubComponent, pathMatch: 'full' },
      { path: 'portfolio', component: HomeComponent },
      { path: 'solicitar-web', component: CustomWebsitesComponent },
      { path: 'request-website', component: CustomWebsitesComponent },
      { path: 'custom-websites', canActivate: [redirectLegacyCustomWebsites], component: CustomWebsitesComponent },
      { path: 'diseno-web-novelda', canActivate: [esOnlyLocalGuard], component: LocalLandingComponent },
      { path: 'diseno-web-alicante', canActivate: [alicanteEsGuard], component: LocalLandingComponent },
      { path: 'web-design-alicante', canActivate: [alicanteEnGuard], component: LocalLandingComponent },
      { path: 'diseno-web-elda-petrer', canActivate: [esOnlyLocalGuard], component: LocalLandingComponent },
      { path: 'diseno-web-villena', canActivate: [esOnlyLocalGuard], component: LocalLandingComponent },
      { path: 'diseno-web-aspe-monforte', canActivate: [esOnlyLocalGuard], component: LocalLandingComponent },
      { path: 'aviso-legal', component: LegalComponent },
      { path: 'legal-notice', component: LegalComponent },
      { path: 'privacidad', component: LegalComponent },
      { path: 'privacy-policy', component: LegalComponent },
      { path: 'cookies', component: LegalComponent },
      { path: 'cookies-policy', component: LegalComponent }
    ]
  },
  { path: '**', canActivate: [redirectToDetectedLang], component: LandingHubComponent }
];

@NgModule({
  providers: [
    provideRouter(
      routes,
      withEnabledBlockingInitialNavigation(),
      withInMemoryScrolling({ scrollPositionRestoration: 'top', anchorScrolling: 'enabled' }),
      withViewTransitions({ skipInitialTransition: true })
    )
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
