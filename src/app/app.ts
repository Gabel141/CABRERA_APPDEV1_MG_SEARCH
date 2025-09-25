import { Component, signal } from '@angular/core';
import { SearchBar } from './search-bar/search-bar';
import { SearchResults } from './search-results/search-results'
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [SearchBar, SearchResults, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('APPDEV1_MG_SEARCH');
}
