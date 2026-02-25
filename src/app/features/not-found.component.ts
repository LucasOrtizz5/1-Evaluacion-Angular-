import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  template: `
  `,
  styles: [`
    :host {
      width: 100vw;
      height: 100vh;
      min-height: 100vh;
      min-width: 100vw;
      display: block;
      background-image: url('/bg_rickfigma.jpg');
      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      background-attachment: fixed;
      position: fixed;
      top: 0;
      left: 0;
      z-index: 0;
    }

  `]
})
export class NotFoundComponent {}
