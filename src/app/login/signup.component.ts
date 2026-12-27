import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpServiceService } from '../http-service.service';
import { DaterangeService } from '../daterange.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html'
})
export class SignupComponent implements OnInit{
maxDOB: string = '';
minDOB: string = '';
  endpoint = "http://localhost:8080/Auth/signUp";

  form: any = {
    error: false,
    message: '',
    data: { id: null },
    inputerror: {},
  };

  constructor(private httpService: HttpServiceService, private router: Router,
      private daterangeService: DaterangeService) {
  }

 // DOB Date Range
  ngOnInit(): void {

 

    // Minimum 18 Years Age
let range = this.daterangeService.getDateRange(-100, -18);

this.minDOB = range.min;
this.maxDOB = range.max;

  }




  signUp() {
    var _self = this;
    this.httpService.post(this.endpoint, this.form.data, function (res: any) {

      _self.form.message = '';
      _self.form.inputerror = {};

      if (res.result.message) {
        _self.form.message = res.result.message;
      }

      _self.form.error = !res.success;
      if (_self.form.error && res.result.inputerror) {
        _self.form.inputerror = res.result.inputerror;
      }
    });
  }

  reset() {
    location.reload();
  }
}