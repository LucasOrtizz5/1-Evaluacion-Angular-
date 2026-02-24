import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiResponse } from '../interfaces/character.interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CharactersService {

  private http = inject(HttpClient);


  getCharacters(page: number = 1, name: string = '') {
    return this.http.get<ApiResponse>(
      `https://rickandmortyapi.com/api/character?page=${page}&name=${name}`
    );
  }
}
