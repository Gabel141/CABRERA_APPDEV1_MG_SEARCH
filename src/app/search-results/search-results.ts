import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SearchBar } from '../search-bar/search-bar';
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-search-results',
  imports: [RouterLink, SearchBar, FormsModule],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css'
})
export class SearchResults {

  pages = [
    {id: 0, name: "result1", link: "testlink", desc: "nice"},
    {id: 1, name: "result2", link: "testlink", desc: "testdesc"},
    {id: 2, name: "result3", link: "testlink", desc: "testdesc"},
    {id: 3, name: "result4", link: "testlink", desc: "testdesc"},
    {id: 4, name: "result5", link: "testlink", desc: "testdesc"},
  ]


}
