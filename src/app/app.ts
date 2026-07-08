import { Component } from '@angular/core';
import { PokemonService } from './services/pokemon.service';
import { Pokemon } from '../libs/ed-lib-comun/dto/pokemon.dto';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: false
})
export class App {
  title = 'pokemon-app';
  pokemons: Pokemon[] = [];
  error: string | null = null;
  loading: boolean = false;

  constructor(private pokemonService: PokemonService) {}

  ngOnInit() {
    this.loadPokemons();
  }

  loadPokemons() {
    this.loading = true;
    this.error = null;
    this.pokemonService.getPokemonList(20).subscribe({
      next: (data) => {
        this.pokemons = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error fetching pokemons', err);
        this.error = 'Failed to load pokemons';
        this.loading = false;
      }
    });
  }
}