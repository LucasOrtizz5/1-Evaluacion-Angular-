import { Component, inject, OnInit, signal } from '@angular/core';
import { CharactersService } from '../services/characters.service';
import { Character } from '../interfaces/character.interface';

@Component({
  selector: 'app-characters-page',
  standalone: true,
  templateUrl: './characters-page.html',
  styleUrl: './characters-page.css',
  imports: [],
})
export class CharactersPage implements OnInit {

  private charactersService = inject(CharactersService);

  characters = signal<Character[]>([]);
  isLoading = signal(true);
  hasError = signal(false);

  ngOnInit(): void {
    console.log('ngOnInit ejecutado');

    this.charactersService.getCharacters()
      .subscribe({
        next: (response) => {
          console.log('Respuesta recibida');

          this.characters.set(response.results);
          this.isLoading.set(false);
        },
        error: () => {
          this.hasError.set(true);
          this.isLoading.set(false);
        }
      });
  }
}
