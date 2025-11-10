import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly title = 'Calculator';
  readonly display = signal<string>('');

  readonly buttons = [
    'C', '⌫', '/', '*',
    '7', '8', '9', '-',
    '4', '5', '6', '+',
    '1', '2', '3', '=',
    '0', '.'
  ] as const;

  append(value: string): void {
    switch (value) {
      case 'C': this.clear(); break;
      case '⌫': this.deleteLast(); break;
      case '=': this.calculate(); break;
      default: this.display.update(d => d + value);
    }
  }

  clear(): void {
    this.display.set('');
  }

  deleteLast(): void {
    this.display.update(d => d.slice(0, -1));
  }

  calculate(): void {
    try {
      const cleaned = this.display().replace(/[^0-9+\-*/.()]/g, '');
      const result = eval(cleaned);
      if (typeof result !== 'number' || isNaN(result)) throw new Error();
      this.display.set(result.toString());
    } catch {
      this.display.set('Error');
      setTimeout(() => this.display.set(''), 1000);
    }
  }

  handleKey(event: KeyboardEvent): void {
    const key = event.key;
    if (/[0-9+\-*/.()]/.test(key)) this.display.update(d => d + key);
    else if (key === 'Enter') this.calculate();
    else if (key === 'Backspace') this.deleteLast();
    else if (key === 'Escape') this.clear();
  }
}
