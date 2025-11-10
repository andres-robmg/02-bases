import { effect, Injectable, signal } from '@angular/core';
import { Character } from '../components/dragonball/dragonball-characters-list/dragonball-characters-list';

const loadFromLocalStorage = (): Character[] => {
  const characters = localStorage.getItem('dragonball-characters');

  return characters ? JSON.parse(characters) : [];
};

@Injectable({ providedIn: 'root' })
export class DragonBallService {
  characters = signal<Character[]>(loadFromLocalStorage());

  addCharacter(character: Character) {
    this.characters.update((list) => [...list, character]);
  }

  getCharacters() {
    return this.characters();
  }

  saveToLocalStorage = effect(() => {
    localStorage.setItem('dragonball-characters', JSON.stringify(this.characters()));
  });
}
