import { ChangeDetectionStrategy, Component, computed, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './counter.component.html',
  styleUrls: ['./counter.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CounterComponent implements OnInit {
  counter = 10;
  counterSignal = signal(this.counter);

  ngOnInit(): void {
    console.log('initialized');
  }

  increaseBy(value: number): void {
    this.counter += value;
    this.counterSignal.set(this.counter);
  }

  resetCounter = (): void => {
    this.counter = 0;
    this.counterSignal.set(0);
  };
}
