import { NgClass } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { DragonballCharactersList } from '../../components/dragonball/dragonball-characters-list/dragonball-characters-list';
import { DragonballCharacter } from '../../components/dragonball/dragonball-character/dragonball-character';
import { DragonBallService } from '../../services/dragonball.service';

interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'app-dragonball-super-page',
  imports: [DragonballCharactersList, DragonballCharacter, DragonballCharacter],
  templateUrl: './dragonball-super-page.html',
  styleUrl: './dragonball-super-page.scss',
})
export class DragonballSuperPage {
  charactersList = signal<Character[]>([]);

  /* constructor(public dragonBallService: DragonBallService) {
    const characters = this.dragonBallService.getCharacters();
    this.charactersList.set(characters);
  } */

  public dragonBallService = inject(DragonBallService);

  addCharacter(character: Character) {
    this.dragonBallService.addCharacter(character);
  }
}
