import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-banking',
  templateUrl: './banking.component.html',
  styles: [
  ]
})
export class BankingComponent extends BaseCtl {



  constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
    super(locator.endpoints.BANKING, locator, route);
  }

}
