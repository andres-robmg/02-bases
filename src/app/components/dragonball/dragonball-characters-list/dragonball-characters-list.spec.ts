import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DragonballCharactersList } from './dragonball-characters-list';

describe('DragonballCharactersList', () => {
  let component: DragonballCharactersList;
  let fixture: ComponentFixture<DragonballCharactersList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DragonballCharactersList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DragonballCharactersList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
