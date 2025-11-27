import { Component } from '@angular/core';
import { ThemeServiceService } from './core/services/theme-service.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'chat-app';

  constructor(
    private themeService: ThemeServiceService,
  ) {
    this.themeService.applyTheme();
  }

}
