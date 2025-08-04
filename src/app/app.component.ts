import {Component, inject, OnInit} from '@angular/core'
import {MatButton, MatButtonModule, MatIconButton} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

import {CardComponent} from '../components/card/card.component';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {ItemModel} from '../models/item.model';
import {AsyncPipe} from '@angular/common';
import {MatAutocompleteModule} from '@angular/material/autocomplete';
import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';

import {HeaderComponent} from '../components/header/header.component';
import {MatDialog} from '@angular/material/dialog';
import {DialogComponent} from '../components/dialog/dialog.component';
import {FooterComponent} from '../components/footer/footer.component';


@Component({
  selector: 'app-root',
  imports: [
    FormsModule,
    CardComponent,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    ReactiveFormsModule,
    HeaderComponent,
    MatButtonModule,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  dialog = inject(MatDialog);

  openDialog() {
    this.dialog.open(DialogComponent, {
      data: {
        cartListInApp: this.cartList
      },
    });
  }


  cartList: ItemModel[] = [];
  addItem(newItem: ItemModel) {
    this.cartList.push(newItem);
    console.log(this.cartList);
  }


  productsList: ItemModel[]  = [
    {
      id: 1,
      title: 'Product 1',
      description: 'Description of Product 1',
      image: 'https://via.placeholder.com/150',
      price: 100,
    },
    {
      id: 2,
      title: 'Product 2',
      description: 'Description of Product 2',
      image: 'https://via.placeholder.com/150',
      price: 200,
    },
    {
      id: 3,
      title: 'Product 3',
      description: 'Description of Product 3',
      image: 'https://via.placeholder.com/150',
      price: 300,
    }
  ]





}


