import { Component, OnDestroy, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnDestroy {
  private readonly now = signal(Date.now());
  private readonly timerId = window.setInterval(() => this.now.set(Date.now()), 1000);

  protected readonly countdown = computed(() => {
    const now = new Date(this.now());
    const celebrating = now.getMonth() === 0 && now.getDate() === 1;
    const year = celebrating ? now.getFullYear() : now.getFullYear() + 1;
    const target = celebrating ? now : new Date(year, 0, 1);
    const totalSeconds = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));

    return {
      celebrating,
      year,
      days: this.pad(Math.floor(totalSeconds / 86_400)),
      hours: this.pad(Math.floor((totalSeconds % 86_400) / 3_600)),
      minutes: this.pad(Math.floor((totalSeconds % 3_600) / 60)),
      seconds: this.pad(totalSeconds % 60),
    };
  });

  ngOnDestroy(): void {
    window.clearInterval(this.timerId);
  }

  private pad(value: number): string {
    return value.toString().padStart(2, '0');
  }
}
