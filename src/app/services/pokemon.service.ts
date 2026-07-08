import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map, switchMap } from 'rxjs';
import { PokemonListResponse, Pokemon } from '../../libs/ed-lib-comun/dto/pokemon.dto';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private apiUrl = 'https://pokeapi.co/api/v2';

  constructor(private http: HttpClient) {}

  getPokemonList(limit: number = 20): Observable<Pokemon[]> {
    return this.http.get<PokemonListResponse>(`${this.apiUrl}/pokemon?limit=${limit}`).pipe(
      switchMap((response) => {
        const pokemonDetailsRequests = response.results.map((pokemon) =>
          this.http.get<Pokemon>(pokemon.url)
        );
        return forkJoin(pokemonDetailsRequests);
      }),
      map((pokemons: Pokemon[]) => {
        return pokemons.map((pokemon) => ({
          ...pokemon,
          id: pokemon.id // already present, but just to be explicit
        }));
      })
    );
  }
}