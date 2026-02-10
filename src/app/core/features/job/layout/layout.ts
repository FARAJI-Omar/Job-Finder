import { Component } from '@angular/core';
import { Navbar } from "../../../shared/components/navbar/navbar";
import { Footer } from "../../../shared/components/footer/footer";

@Component({
  selector: 'app-layout',
  imports: [Navbar, Footer],
  templateUrl: './layout.html',
})
export class Layout {

}
