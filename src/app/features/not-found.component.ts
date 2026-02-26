import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">

      <!-- Desktop image -->
      <img
        src="/bg_rickfigma.jpg"
        class="desktop-img"
        alt="404 desktop"
      />

      <!-- Mobile layout -->
      <div class="mobile-content">

        <img
          src="/bg_ricksolo.png"
          alt="Rick"
          class="mobile-img"
        />

        <h1>404</h1>
        <p>Oops! Page not found</p>

        <a routerLink="/" class="btn btn-dark">
          Go Back
        </a>

      </div>

    </div>
  `,
  styles: [`
    .not-found {
      min-height: 100vh;
      background: #63ff00;
      display: flex;
      justify-content: center;
      align-items: center;
      overflow: hidden;
    }
    .desktop-img {
      width: 100%;
      height: 100vh;
      object-fit: cover;
    }

    .mobile-content {
      display: none;
    }

    @media (max-width: 768px) {

      .desktop-img {
        display: none;
      }

      .mobile-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 20px;
      }

      .mobile-img {
        width: 80%;
        max-width: 320px;
        margin-bottom: 20px;
      }
    }

    h1 {
      font-size: 4rem;
      font-weight: bold;
      color: #111;
    }

    p {
      font-size: 1.2rem;
      color: #222;
      margin-bottom: 20px;
    }
  `]
})
export class NotFoundComponent {}
