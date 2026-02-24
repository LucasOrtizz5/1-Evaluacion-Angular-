import { Component, inject, OnInit } from '@angular/core';
import { CharactersService } from '../services/characters';
import { Character } from '../interfaces/character.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-characters-page',
  standalone: true,
  templateUrl: './characters-page.html',
  styleUrl: './characters-page.css',
  imports: [CommonModule]
})
export class CharactersPage implements OnInit {

  private charactersService = inject(CharactersService);

  characters: Character[] = [];

  ngOnInit(): void {
    this.charactersService.getCharacters()
      .subscribe(response => {
        this.characters = response.results;
        console.log(response);
      });
  }
}
