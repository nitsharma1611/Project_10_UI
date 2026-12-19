import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BaseCtl } from '../base.component';
import { ServiceLocatorService } from '../service-locator.service';
import { DaterangeService } from '../daterange.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-myProfile',
  templateUrl: './my-profile.component.html',
})
export class MyprofileComponent extends BaseCtl implements OnInit {

  maxDOB: string = '';
  fileToUpload: File | null = null;
  imagePreview: any = null;

  constructor(
    public locator: ServiceLocatorService,
    route: ActivatedRoute,
    private daterangeService: DaterangeService,
    private httpClient: HttpClient
  ) {
    super(locator.endpoints.USER, locator, route);
  }

  // Initialize My Profile
  override ngOnInit(): void {

    super.ngOnInit();

    this.maxDOB = this.daterangeService.getDOBMaxDate();

    // Call preload from BaseCtl
    this.preload();

    // Get logged-in user ID
    const userId = localStorage.getItem('userId');

    if (userId) {

      this.form.data.id = Number(userId);

      // Get logged-in user details
      this.display();

    } else {

      this.form.error = true;
      this.form.message = 'User ID not found. Please login again.';

    }
  }

  // Display logged-in user details
  override display(): void {

    var _self = this;

    this.serviceLocator.httpService.get(
      this.api.get + '/' + this.form.data.id,
      function (res: any) {

        console.log('Profile API Response:', res);

        if (res.success) {

          _self.form.data = res.result.data;

          if (_self.form.data.dob) {

            _self.form.data.dob =
              new Date(_self.form.data.dob)
                .toISOString()
                .split('T')[0];

          }

        } else {

          _self.form.error = true;
          _self.form.message = res.result.message;

        }
      }
    );
  }

  // Update My Profile
  myProfile(): void {

    var _self = this;

    this.serviceLocator.httpService.post(
      'http://localhost:8080/User/myProfile',
      this.form.data,
      function (res: any) {

        _self.form.message = '';
        _self.form.inputerror = {};
        _self.form.error = false;

        if (res.success) {

          _self.form.message = res.result.message;

          // Upload image if selected
          if (_self.fileToUpload) {

            _self.myFile();

          } else {

            _self.display();

          }

        } else {

          _self.form.error = true;

          if (res.result.inputerror) {

            _self.form.inputerror = res.result.inputerror;

          }

          _self.form.message = res.result.message;

        }
      }
    );
  }

  // File Selection and Image Preview
  onFileSelect(files: FileList | null): void {

    if (!files || files.length === 0) {

      console.log('No file selected');
      return;

    }

    this.fileToUpload = files.item(0);

    if (this.fileToUpload) {

      const reader = new FileReader();

      reader.onload = (e: any) => {

        this.imagePreview = e.target.result;

      };

      reader.readAsDataURL(this.fileToUpload);

    }

    console.log('Selected File:', this.fileToUpload);

  }

  // Image Upload Method
  myFile(): void {

    if (!this.fileToUpload) {

      console.log('No file selected');
      return;

    }

    const formData = new FormData();

    formData.append('file', this.fileToUpload);

    this.httpClient.post(
      'http://localhost:8080/User/profilePic/' + this.form.data.id,
      formData
    ).subscribe(

      (data: any) => {

        console.log('Upload Success:', data);

        this.fileToUpload = null;

        this.display();

      },

      (error: any) => {

        console.log('Upload Error:', error);

        this.form.error = true;

        this.form.message = 'Profile updated but image upload failed.';

      }
    );
  }

  // Display Default Image
  setDefaultImage(event: Event): void {

    const img = event.target as HTMLImageElement;

    if (!img.src.endsWith('/assets/images/default.jpg')) {

      img.src = 'assets/images/default.jpg';

    }
  }

}