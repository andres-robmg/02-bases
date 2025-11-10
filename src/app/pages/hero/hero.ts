import { UpperCasePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [UpperCasePipe],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  name: any = signal('Ironman');
  age: any = signal(45);

  heroDescription = computed(() => {
    return `${this.name()} - ${this.age()}`;
  });

  capitalizedName = computed(() => {
    return this.name().toUpperCase();
  });

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }

  changeHero() {
    this.name.set('Spiderman');
    this.age.set(22);
  }

  changeAge() {
    this.age.set(60);
  }

  getCapitalizedName() {
    return this.name().toUpperCase();
  }

  getHeroDescription() {
    return `${this.name()} - ${this.age()}`;
  }
}
