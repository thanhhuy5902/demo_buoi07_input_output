import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatButton} from '@angular/material/button';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle, MatCardTitle
} from '@angular/material/card';
import {ItemModel} from '../../models/item.model';

@Component({
  selector: 'app-card',
  imports: [
    MatButton,
    MatCard,
    MatCardActions,
    MatCardContent,
    MatCardHeader,
    MatCardImage,
    MatCardSubtitle,
    MatCardTitle
  ],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent implements OnInit{

  @Input() itemInCard!: ItemModel ;
  @Output() addToCartEvent = new EventEmitter<ItemModel>();


  addToCart(item: ItemModel){
    this.addToCartEvent.emit(item)
  }


  constructor() {
  }

  ngOnInit(): void {
    // Initialization logic can go here if needed
    console.log(this.itemInCard);

  }







}


