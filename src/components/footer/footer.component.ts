import { Component } from '@angular/core';
import {MatIconButton} from "@angular/material/button";
import {MatToolbar} from "@angular/material/toolbar";
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-footer',
  imports: [
    MatIconButton,
    MatToolbar,
    MatIconModule
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

}
