import { Component } from '@angular/core';
import { BaseListCtl } from '../base-list.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-banking-list',
  templateUrl: './banking-list.component.html',
  styles: [
  ]
})
export class BankingListComponent extends BaseListCtl {



  constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
    super(locator.endpoints.BANKING, locator, route);
  }
}
