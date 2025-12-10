import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Grocery {
  items: any[] = [
  {
    id:1,
    name:'Tamato',
    description:'You get a fresh and ripe Tamato.'
  },
  {
    id:2,
    name:'Banana',
    description:'A bunch of sweet, ripe bananas.'
  },
  {
    id:3,
    name:'Milk',
    description:'A gallon of organic whole milk.'
  },
  {
    id:4,
    name:'Bread',
    description:'A loaf of freahly baked whole grain bread.'
    },
  {
    id:5,
    name:'eggs',
    description:'A dozen large, free-range-eggs.'
  },
  {
    id:6,
    name:'Chicken Breast',
    description:'A pack of skinless, boneless chicken breasts.'
  },
  {
    id:7,
    name:'Carrots',
    description:'A bag of crunchy, organic carrots.'
  },
  
]

constructor(){}

getItems(){
  return this.items
}
  
}
