import { Component, input } from '@angular/core';

export interface Character {
  id: number;
  name: string;
  power: number;
}

@Component({
  selector: 'dragonball-characters-list',
  imports: [],
  templateUrl: './dragonball-characters-list.html',
  styleUrl: './dragonball-characters-list.scss',
})
export class DragonballCharactersList {
  characters = input.required<Character[]>();
  listName = input<string>();
}
