import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient, provideHttpClient, withFetch } from '@angular/common/http';
import { SidebarComponent } from './sidebar/sidebar.component';
import { SocialMediaComponent } from './social-media/social-media.component';
import { ThemeSwitchComponent } from './components/theme-switch/theme-switch.component';
import { ButtonComponent } from './components/button/button.component';
import { LanguageSelectorComponent } from './components/language-selector/language-selector.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { LandingHubComponent } from './landing-hub/landing-hub.component';
import { CustomWebsitesComponent } from './custom-websites/custom-websites.component';
import { CookieBannerComponent } from './components/cookie-banner/cookie-banner.component';
import { FooterComponent } from './components/footer/footer.component';
import { LegalComponent } from './legal/legal.component';
import { ParallaxDirective } from './directives/parallax.directive';
import { ScrollRevealDirective } from './directives/scroll-reveal.directive';
import { ScrollFocusDirective } from './directives/scroll-focus.directive';
import { EditorialCursorDirective } from './directives/editorial-cursor.directive';
import { MediaLightboxComponent } from './components/media-lightbox/media-lightbox.component';
import { ParallaxStageComponent } from './components/parallax-stage/parallax-stage.component';
import { BrandLogoComponent } from './components/brand-logo/brand-logo.component';
import { ParallaxHeroComponent } from './components/parallax-hero/parallax-hero.component';
import { AmbientMeshComponent } from './components/ambient-mesh/ambient-mesh.component';
import { LocalLandingComponent } from './local-landing/local-landing.component';

export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http);
}

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    SocialMediaComponent,
    ThemeSwitchComponent,
    ButtonComponent,
    LanguageSelectorComponent,
    LandingHubComponent,
    CustomWebsitesComponent,
    CookieBannerComponent,
    FooterComponent,
    LegalComponent,
    ParallaxDirective,
    ScrollRevealDirective,
    ScrollFocusDirective,
    EditorialCursorDirective,
    MediaLightboxComponent,
    ParallaxStageComponent,
    BrandLogoComponent,
    ParallaxHeroComponent,
    AmbientMeshComponent,
    LocalLandingComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: (HttpLoaderFactory),
        deps: [HttpClient]
      }
    })
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient(withFetch())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
