import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css'
})
export class SearchBar {

  pages = [
    {id: 0, name: "Youtube", link: "https://www.youtube.com", desc: "YouTube is a free, global video-sharing website and app owned by Google, founded in 2005 by former PayPal employees Chad Hurley, Jawed Karim, and Steve Chen."},
    {id: 1, name: "Google Classroom", link: "https://classroom.google.com/", desc: "A central hub for tools and resources designed to help educators manage classrooms and enrich learning experiences."},
    {id: 2, name: "Github", link: "https://github.com/", desc: "GitHub is a cloud-based platform where you can store, share, and work together with others to write code."},
    {id: 3, name: "Angular Dev", link: "https://angular.dev/", desc: "The framework for building scalable web apps with confidence"},
    {id: 4, name: "W3Schools", link: "https://www.w3schools.com/", desc: "Learn to Code with the world's largest web developer site."},
    {id: 5, name: "MySQL", link: "https://www.mysql.com/", desc: "The most comprehensive set of advanced features, management tools and technical support to achieve the highest levels of MySQL."},
    {id: 6, name: "Google Docs", link: "https://workspace.google.com/intl/en_ph/products/docs/", desc: "Create online documents and edit PDFs with Google Docs. Collaborate in real-time from any device and use AI to generate drafts, templates, and more."},
    {id: 7, name: "Google Slides", link: "https://workspace.google.com/intl/en_ph/products/slides/", desc: "Create stunning presentations with Google Slides. Discover slide templates for every use case, use AI to generate unique visualizations, and more."},
  ]

  filteredItems = [...this.pages];
  searchTerm: string = '';

  addFilter(): void {
    if (!this.searchTerm) {
      this.filteredItems = [...this.pages];
      return;
    }
    const lowerCaseSearchItem = this.searchTerm.toLowerCase();
    this.filteredItems = this.pages.filter(pages => pages.name.toLowerCase().includes(lowerCaseSearchItem) || pages.desc.toLowerCase().includes(lowerCaseSearchItem))
  }
}
