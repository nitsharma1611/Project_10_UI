import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styles: [
  ]
})
export class ProductComponent extends BaseCtl {



  constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
    super(locator.endpoints.PRODUCT, locator, route);
  }
}
