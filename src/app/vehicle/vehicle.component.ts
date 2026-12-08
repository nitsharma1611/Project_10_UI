import { Component } from '@angular/core';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-vehicle',
  templateUrl: './vehicle.component.html',
  styles: [
  ]
})
export class VehicleComponent extends BaseCtl {



  constructor(public locator: ServiceLocatorService, route: ActivatedRoute) {
    super(locator.endpoints.VEHICLE, locator, route);
  }

}
