import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { DemoBuyModal } from './shared/components/demo-buy-modal/demo-buy-modal';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, DemoBuyModal],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
