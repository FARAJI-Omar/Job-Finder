import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { Footer } from '../../../shared/components/footer/footer';

@Component({
  selector: 'app-user-layout',
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './layout.html',
})
export class Layout {

}
