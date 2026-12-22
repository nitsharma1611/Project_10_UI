import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './login/signup.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UserComponent } from './user/user.component';
import { UserListComponent } from './user/user-list.component';
import { RoleComponent } from './role/role.component';
import { CollegeComponent } from './college/college.component';
import { StudentComponent } from './student/student.component';
import { MarksheetComponent } from './marksheet/marksheet.component';
import { SubjectComponent } from './subject/subject.component';
import { CourseComponent } from './course/course.component';
import { TimetableComponent } from './timetable/timetable.component';
import { FacultyComponent } from './faculty/faculty.component';
import { RoleListComponent } from './role/role-list.component';
import { CollegeListComponent } from './college/college-list.component';
import { StudentListComponent } from './student/student-list.component';
import { MarksheetListComponent } from './marksheet/marksheet-list.component';
import { CourseListComponent } from './course/course-list.component';
import { SubjectListComponent } from './subject/subject-list.component';
import { TimetableListComponent } from './timetable/timetable-list.component';
import { FacultyListComponent } from './faculty/faculty-list.component';
import { ForgotpasswordComponent } from './login/forgotpassword.component';
import { EmployeeListComponent } from './employee/employee-list.component';
import { EmployeeComponent } from './employee/employee.component';
import { MyprofileComponent } from './user/my-profile.component';

import { ChangePasswordComponent } from './user/change-password.component';
import { MarksheetMeritListComponent } from './marksheet/marksheet-merit-list.component';
import { GetMarksheetComponent } from './marksheet/get-marksheet.component';
import { LibraryListComponent } from './library/library-list.component';
import { LibraryComponent } from './library/library.component';
import { BankingComponent } from './banking/banking.component';
import { BankingListComponent } from './banking/banking-list.component';
import { ProductComponent } from './product/product.component';
import { ProductListComponent } from './product/product-list.component';
import { HospitalComponent } from './hospital/hospital.component';
import { HospitalListComponent } from './hospital/hospital-list.component';
import { VehicleComponent } from './vehicle/vehicle.component';
import { VehicleListComponent } from './vehicle/vehicle-list.component';
import { MovieComponent } from './movie/movie.component';
import { MovieListComponent } from './movie/movie-list.component';
import { BusComponent } from './bus/bus.component';
import { BusListComponent } from './bus/bus-list.component';



const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard'
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },

  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'signup',
    component: SignupComponent
  },
  
  {
    path: 'forgotpassword',
    component: ForgotpasswordComponent
  },
  {
    path: 'changePassword',
    component: ChangePasswordComponent
  },
{
    path: 'myProfile',
    component: MyprofileComponent
  },

{
    path: 'home',
    component: DashboardComponent
  }
,


  {
    path: 'user',
    component: UserComponent
  },
  {
    path: 'user/:id',
    component: UserComponent
  },
  {
    path: 'userList',
    component: UserListComponent
  },
  {
    path: 'role',
    component: RoleComponent
  },
  {
    path: 'role/:id',
    component: RoleComponent
  },
  {
    path: 'roleList',
    component: RoleListComponent
  },
  {
    path: 'college',
    component: CollegeComponent
  },
  {
    path: 'college/:id',
    component: CollegeComponent
  },
  {
    path: 'collegeList',
    component: CollegeListComponent
  },
  {
    path: 'student',
    component: StudentComponent
  },
  {
    path: 'student/:id',
    component: StudentComponent
  },
  {
    path: 'studentList',
    component: StudentListComponent
  },
  {
    path: 'marksheet',
    component: MarksheetComponent
  },
  {
    path: 'marksheet/:id',
    component: MarksheetComponent
  },
  {
    path: 'getMarksheet',
    component: GetMarksheetComponent
  },
  {
    path: 'marksheetList',
    component: MarksheetListComponent
  },
  {
    path: 'marksheetMeritList',
    component: MarksheetMeritListComponent
  },
  {
    path: 'course',
    component: CourseComponent
  },
  {
    path: 'course/:id',
    component: CourseComponent
  },
  {
    path: 'courseList',
    component: CourseListComponent
  },
  {
    path: 'subject',
    component: SubjectComponent
  },
  {
    path: 'subject/:id',
    component: SubjectComponent
  },
  {
    path: 'subjectList',
    component: SubjectListComponent
  },
  {
    path: 'timetable',
    component: TimetableComponent
  },
  {
    path: 'timetable/:id',
    component: TimetableComponent
  },
  {
    path: 'timetableList',
    component: TimetableListComponent
  },
  {
    path: 'faculty',
    component: FacultyComponent
  },
  {
    path: 'faculty/:id',
    component: FacultyComponent
  },
  {
    path: 'facultyList',
    component: FacultyListComponent
  },
  {
    path: 'employee',
    component: EmployeeComponent
  },
  {
    path: 'employee/:id',
    component: EmployeeComponent
  },
  {
    path: 'employeeList',
    component: EmployeeListComponent
  },
  {
    path: 'library',
    component: LibraryComponent
  },
  {
    path: 'library/:id',
    component: LibraryComponent
  },
  {
    path: 'libraryList',
    component: LibraryListComponent
  },{
    path: 'banking',
    component: BankingComponent
  },
  {
    path: 'banking/:id',
    component: BankingComponent
  },
  {
    path: 'bankingList',
    component: BankingListComponent
  }
  ,{
    path: 'product',
    component: ProductComponent
  },
  {
    path: 'product/:id',
    component: ProductComponent
  },
  {
    path: 'productList',
    component: ProductListComponent
  },{
    path: 'hospital',
    component: HospitalComponent
  },
  {
    path: 'hospital/:id',
    component: HospitalComponent
  },
  {
    path: 'hospitalList',
    component: HospitalListComponent
  }
  ,{
    path: 'vehicle',
    component: VehicleComponent
  },
  {
    path: 'vehicle/:id',
    component: VehicleComponent
  },
  {
    path: 'vehicleList',
    component: VehicleListComponent
  }
  ,{
    path: 'movie',
    component: MovieComponent
  },
  {
    path: 'movie/:id',
    component: MovieComponent
  },
  {
    path: 'movieList',
    component: MovieListComponent
  }

,{
    path: 'bus',
    component: BusComponent
  },
  {
    path: 'bus/:id',
    component: BusComponent
  },
  {
    path: 'busList',
    component: BusListComponent
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}