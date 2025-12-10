import { Component, inject, OnInit } from '@angular/core';

import { Router } from '@angular/router';
import { Grocery } from '../services/grocery/grocery';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Haptics, ImpactStyle } from '@capacitor/haptics';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
sizeCheck:number = 6;
name!: string;
items: any[] =[];
image: string | undefined;

// private router = inject(Router)
private groceryService = inject(Grocery);
  constructor() {
    this.name='col111'
  }
  ngOnInit(): void {
    this.items = this.groceryService.getItems();
  }

  view(item:any){
    console.log(item);
  }
  // navigate(){
  //   this.router.navigate(['/','home', 'item-detail'])
  // }
  
 async uploadImage(){

  try { 
    const permission = await Camera.checkPermissions();
    const image = await Camera.getPhoto({
    quality: 90,
    allowEditing: true,
    source:CameraSource.Camera,
    resultType: CameraResultType.Uri
  });
  console.log(image)
  this.image = image.webPath
    
  } catch (e) {
    console.log(e)
    
  }
   
 }

  // uploadIma22ge1(){
  //   Camera.getPhoto({
  //   quality: 90,
  //   allowEditing: true,
  //   resultType: CameraResultType.Uri
  // }).then((image)=>{
  //   console.log(image)
  // }).catch((e)=>{
  //   console.log(e)
  // });



vibrate() {
  Haptics.impact({ style: ImpactStyle.Medium });
}

 


}


