import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EndpointServiceService {

  constructor() { }

  public SERVER_URL = "http://localhost:8080";
  public JASPER = this.SERVER_URL + "/jasper";
  public USER = this.SERVER_URL + "/User";
  public ROLE = this.SERVER_URL + "/Role";
  public COLLEGE = this.SERVER_URL + "/College";
  public MARKSHEET = this.SERVER_URL + "/Marksheet";
  public STUDENT = this.SERVER_URL + "/Student";
  public SUBJECT = this.SERVER_URL + "/Subject";
  public COURSE = this.SERVER_URL + "/Course";
  public TIMETABLE = this.SERVER_URL + "/TimeTable";
  public FACULTY = this.SERVER_URL + "/Faculty";
   public EMPLOYEE = this.SERVER_URL + "/Employee";
   public LIBRARY = this.SERVER_URL + "/Library";
    public BANKING = this.SERVER_URL + "/Banking";
    public PRODUCT = this.SERVER_URL + "/Product";
    public HOSPITAL = this.SERVER_URL + "/Hospital";
    public VEHICLE = this.SERVER_URL + "/Vehicle";
    public MOVIE = this.SERVER_URL + "/Movie";
    public BUS = this.SERVER_URL + "/Bus";

}