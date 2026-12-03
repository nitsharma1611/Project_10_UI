import { Component } from '@angular/core';
import { BaseListCtl } from '../base-list.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styles: [
  ]
})
export class ProductListComponent extends BaseListCtl {



  constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
    super(locator.endpoints.PRODUCT, locator, route);
  }
}
