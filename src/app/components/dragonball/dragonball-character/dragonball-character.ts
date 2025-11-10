import { Component, output, Output, signal } from '@angular/core';
import { Character } from '../dragonball-characters-list/dragonball-characters-list';

@Component({
  selector: 'dragonball-character-add',
  imports: [],
  templateUrl: './dragonball-character.html',
  styleUrl: './dragonball-character.scss',
})
export class DragonballCharacter {
  characters = signal<Character[]>([]);

  name = signal('');
  power = signal(0);

  newCharacter = output<Character>();

  addCharacterVoid() {
    const newCharacter: Character = {
      id: Math.floor(Math.random() * 10000),
      name: this.name(),
      power: this.power(),
    };
    /* this.characters.update((list: Character[]) => [...list, newCharacter]); */

    this.newCharacter.emit(newCharacter);
  }

  addCharacter() {
    const newCharacter: Character = {
      id: Math.floor(Math.random() * 10000),
      name: this.name(),
      power: this.power(),
    };
    /* this.characters.update((list: Character[]) => [...list, newCharacter]); */

    this.newCharacter.emit(newCharacter);
  }

  resetields = () => {
    this.name.set('');
    this.power.set(0);
  };
}
