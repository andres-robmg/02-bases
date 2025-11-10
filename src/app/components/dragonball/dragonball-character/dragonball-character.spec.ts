import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DragonballCharacter } from './dragonball-character';

describe('DragonballCharacter', () => {
  let component: DragonballCharacter;
  let fixture: ComponentFixture<DragonballCharacter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DragonballCharacter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DragonballCharacter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
