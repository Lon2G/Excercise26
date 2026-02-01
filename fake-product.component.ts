import { Component } from '@angular/core';
import { FakeProductServiceService } from './fake-product-service.service';

@Component({
  selector: 'app-fake-product',
  standalone: false,
  templateUrl: './fake-product.component.html',
  styleUrl: './fake-product.component.css'
})
export class FakeProductComponent {
  data:any
  errMessage:string=''
  constructor(_service:FakeProductServiceService){
    _service.getFakeProductData().subscribe({
      next:(data)=>{ this.data=data},
      error:(err)=>{
        this.errMessage=err
        }
      })
  }
}
