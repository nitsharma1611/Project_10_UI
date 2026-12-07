import { Component } from '@angular/core';
import { BaseListCtl } from '../base-list.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-hospital-list',
  templateUrl: './hospital-list.component.html',
  styles: [
  ]
})
export class HospitalListComponent  extends BaseListCtl {



  constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
    super(locator.endpoints.HOSPITAL, locator, route);
  }

}
