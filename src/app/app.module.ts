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
import { TimelineComponent } from './components/timeline/timeline.component';
import { TimelineItemComponent } from './components/timeline-item/timeline-item.component';
import { ButtonComponent } from './components/button/button.component';
import { AboutMeComponent } from './about-me/about-me.component';
import { SectionWithHeaderComponent } from './components/section-with-header/section-with-header.component';
import { IndexSidebarComponent } from './index-sidebar/index-sidebar.component';
import { IndexSidebarItemComponent } from './index-sidebar/index-sidebar-item/index-sidebar-item.component';
import { MainInformationComponent } from './main-information/main-information.component';
import { TechLogoComponent } from './components/tech-logo/tech-logo.component';
import { DrawerMenuComponent } from './drawer-menu/drawer-menu.component';
import { LanguageSelectorComponent } from './components/language-selector/language-selector.component';
import { ContactComponent } from './contact/contact.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ProjectsComponent } from './projects/projects.component';
import { ProjectCardComponent } from './components/project-card/project-card.component';
import { SkillsComponent } from './skills/skills.component';
import { SkillCardComponent } from './components/skill-card/skill-card.component';
import { TimelineItemLeftComponent } from './components/timeline-item-left/timeline-item-left.component';
import { TechSliderComponent } from './components/tech-slider/tech-slider.component';
import { LandingHubComponent } from './landing-hub/landing-hub.component';
import { HomeComponent } from './home/home.component';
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
import { ShowcaseMarqueeComponent } from './components/showcase-marquee/showcase-marquee.component';
import { AmbientMeshComponent } from './components/ambient-mesh/ambient-mesh.component';
import { LocalLandingComponent } from './local-landing/local-landing.component';

//Use this route in hosting (Production)
// export function HttpLoaderFactory(http: HttpClient) {
//   return new TranslateHttpLoader(http, "/portfolio/assets/i18n/", ".json");
// }

export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http);
}

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    SocialMediaComponent,
    ThemeSwitchComponent,
    TimelineComponent,
    TimelineItemComponent,
    ButtonComponent,
    AboutMeComponent,
    SectionWithHeaderComponent,
    IndexSidebarComponent,
    IndexSidebarItemComponent,
    MainInformationComponent,
    TechLogoComponent,
    DrawerMenuComponent,
    LanguageSelectorComponent,
    ContactComponent,
    ProjectsComponent,
    ProjectCardComponent,
    SkillsComponent,
    SkillCardComponent,
    TimelineItemLeftComponent,
    TechSliderComponent,
    LandingHubComponent,
    HomeComponent,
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
    ShowcaseMarqueeComponent,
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

