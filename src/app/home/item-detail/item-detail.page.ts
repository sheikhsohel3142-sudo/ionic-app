import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import { IonicModule } from "@ionic/angular";
import { Grocery } from 'src/app/services/grocery/grocery';

@Component({
  selector: 'app-item-detail',
  templateUrl: './item-detail.page.html',
  styleUrls: ['./item-detail.page.scss'],
  imports: [IonicModule],
})
export class ItemDetailPage implements OnInit {
  
  item:any;
  private route = inject(ActivatedRoute);
  private gorceryServices = inject(Grocery)
  constructor() { }

  ngOnInit() {
    this.getParamsData()
  }

  // ionViewWillEnter(){
    
  // }
  // ionViewOldEnter(){

  // }
  // ionViewOldLeave(){

  // }
  // ionkViewWillLeave(){

  // }

  getParamsData(){
    const id = this.route.snapshot.paramMap.get('id');
    console.log(id);
    const items = this.gorceryServices.getItems();
    this.item = items.find(item => item.id == id);
    console.log(id);
  }

}
