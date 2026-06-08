import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AddMobileComponent } from './add-mobile/add-mobile.component';
import { MobileListComponent } from './mobile-list/mobile-list.component';
import { MobileService } from './mobile.service';

@NgModule({
  declarations: [
    AppComponent,
    AddMobileComponent,
    MobileListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [MobileService],
  bootstrap: [AppComponent]
})
export class AppModule { }
