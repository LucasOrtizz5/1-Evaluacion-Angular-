import { Component, inject, OnInit, signal } from '@angular/core';
import { CharactersService } from '../services/characters.service';
import { Character, ApiResponse } from '../interfaces/character.interface';
import { computed } from '@angular/core';

@Component({
  selector: 'app-characters-page',
  standalone: true,
  templateUrl: './characters-page.html',
  styleUrl: './characters-page.css',
})
export class CharactersPage implements OnInit {

  private charactersService = inject(CharactersService);

  characters = signal<Character[]>([]);

  // Solo los primeros 10 personajes para mostrar
  visibleCharacters = computed(() => this.characters().slice(0, 10));
  isLoading = signal(true);
  hasError = signal(false);

  currentPage = signal(1);
  totalPages = signal(0);

  searchTerm = signal('');

  ngOnInit(): void {
    this.loadCharacters();
  }

  loadCharacters() {
    this.isLoading.set(true);
    this.hasError.set(false);

    this.charactersService
      .getCharacters(this.currentPage(), this.searchTerm())
      .subscribe({
        next: (response) => {
          this.characters.set(response.results);
          this.totalPages.set(response.info.pages);
          this.isLoading.set(false);
        },
        error: () => {
          this.characters.set([]);
          this.totalPages.set(0);
          this.hasError.set(true);
          this.isLoading.set(false);
        }
      });
  }

  //Paginación
  pages = computed(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    const windowSize = 3;

    if (total === 0) return [];

    let start = current - 1;
    let end = current + 1;

    if (current <= 2) {
      start = 1;
      end = Math.min(windowSize, total);
    }

    if (current >= total - 1) {
      start = Math.max(total - 2, 1);
      end = total;
    }

    const pagesArray = [];
    for (let i = start; i <= end; i++) {
      pagesArray.push(i);
    }

    return pagesArray;
  });
  goToPage(page: number) {
    this.currentPage.set(page);
    this.loadCharacters();
  }


  //Busqueda por nombre
  onSearch(term: string) {
    this.searchTerm.set(term);
    this.currentPage.set(1);
    this.loadCharacters();
  }
}
