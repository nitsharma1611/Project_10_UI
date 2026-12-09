import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class HttpServiceService {

  constructor(private httpClient: HttpClient, private router: Router) {

  }

  post(endpoint: any, bean: any, callback: any) {
    return this.httpClient.post(endpoint, bean, { withCredentials: true }).subscribe((data) => {
      callback(data);
    }, (error) => {
      this.handleError(error);
    });
  }

  get(endpoint: any, callback: any) {
    return this.httpClient.get(endpoint, { withCredentials: true }).subscribe((data) => {
      callback(data);
    }, (error) => {
      this.handleError(error);
    });
  }

  private handleError(error: any): void {
    console.error('Request failed', error);
    if (error.status === 401) {
      localStorage.clear();
      this.router.navigate(['/login'], {
        queryParams: { errorMessage: error.error.error }
      });
    }
  }
downloadReport(endpoint: string, fileName: string) {

    return this.httpClient.get(endpoint, {
        responseType: 'blob'
    }).subscribe({

        next: (response: Blob) => {

            const fileURL = URL.createObjectURL(response);

            const link = document.createElement('a');

            link.href = fileURL;
            link.download = fileName;

            document.body.appendChild(link);

            link.click();
            link.remove();

            setTimeout(() => {
                URL.revokeObjectURL(fileURL);
            }, 1000);
        },

        error: (error) => {

            this.handleError(error);

            if (error.status !== 401) {
                alert("Unable to download report");
            }
        }
    });
}
}