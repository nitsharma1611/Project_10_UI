import { Component, OnInit } from '@angular/core';

interface DashboardCard {
  title: string;
  description: string;
  icon: string;
  color: string;
  route: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {

  loginId: any;
  role: any;
  fname: any;
  lname: any;
  userId: any;

  // Login Status
  isLoggedIn: boolean = false;

  // User Roles
  isAdmin: boolean = false;
  isStudent: boolean = false;
  isCollege: boolean = false;
  isKiosk: boolean = false;

  ngOnInit(): void {

    // Get Login Details From Local Storage

    this.loginId = localStorage.getItem("loginId");
    this.role = localStorage.getItem("role");

    this.userId = localStorage.getItem('userId');

    // Check Login Status

    this.isLoggedIn = this.loginId != null;

    // Check User Roles

    this.isAdmin = this.isLoggedIn && this.role === 'Admin';

    this.isStudent = this.isLoggedIn && this.role === 'Student';

    this.isCollege = this.isLoggedIn && this.role === 'College';

    this.isKiosk = this.isLoggedIn && this.role === 'KIOSK';

  }

  // ================= ROLE-BASED CARD DATA =================
  readonly cardsByRole: Record<string, DashboardCard[]> = {
    // ADMIN
    admin: [
      {
        title: 'Users',
        description: 'Manage system users',
        icon: 'bi-people-fill',
        color: 'text-primary',
        route: '/userList'
      },
      {
        title: 'Colleges',
        description: 'Manage college records',
        icon: 'bi-bank2',
        color: 'text-success',
        route: '/collegeList'
      },
      {
        title: 'Students',
        description: 'Manage student records',
        icon: 'bi-mortarboard-fill',
        color: 'text-info',
        route: '/studentList'
      },
      {
        title: 'Marksheets',
        description: 'Manage marksheet records',
        icon: 'bi-file-earmark-text-fill',
        color: 'text-warning',
        route: '/marksheetList'
      },
      {
        title: 'Roles',
        description: 'Manage user roles',
        icon: 'bi-shield-fill-check',
        color: 'text-danger',
        route: '/roleList'
      },
      {
        title: 'Merit List',
        description: 'View merit rankings',
        icon: 'bi-trophy-fill',
        color: 'text-success',
        route: '/marksheetMeritList'
      },
      {
        title: 'Employees',
        description: 'Manage employee records',
        icon: 'bi-person-badge-fill',
        color: 'text-primary',
        route: '/employeeList'
      },
      {
        title: 'Faculty',
        description: 'Manage faculty records',
        icon: 'bi-person-badge-fill',
        color: 'text-info',
        route: '/facultyList'
      }
    ],

    // STUDENT
    student: [
      {
        title: 'My Marksheet',
        description: 'View your academic results',
        icon: 'bi-file-earmark-text-fill',
        color: 'text-primary',
        route: '/getMarksheet'
      },
      {
        title: 'Students',
        description: 'Manage student records',
        icon: 'bi-mortarboard-fill',
        color: 'text-info',
        route: '/studentList'
      },
      {
        title: 'My Profile',
        description: 'View and edit your details',
        icon: 'bi-person-circle',
        color: 'text-success',
        route: '/myProfile'
      },
      {
        title: 'Change Password',
        description: 'Update your login password',
        icon: 'bi-key-fill',
        color: 'text-warning',
        route: '/changePassword'
      },
      {
        title: 'Merit List',
        description: 'View class rankings',
        icon: 'bi-trophy-fill',
        color: 'text-danger',
        route: '/marksheetMeritList'
      }
    ],

    // COLLEGE
    college: [
      {
        title: 'Students',
        description: 'Manage college students',
        icon: 'bi-mortarboard-fill',
        color: 'text-primary',
        route: '/studentList'
      },
      {
        title: 'Faculty',
        description: 'Manage faculty records',
        icon: 'bi-person-badge-fill',
        color: 'text-success',
        route: '/facultyList'
      },
      {
        title: 'Courses',
        description: 'Manage college courses',
        icon: 'bi-book-fill',
        color: 'text-warning',
        route: '/courseList'
      },
      {
        title: 'Subjects',
        description: 'Manage course subjects',
        icon: 'bi-journal-bookmark-fill',
        color: 'text-info',
        route: '/subjectList'
      },
      {
        title: 'My Profile',
        description: 'View and edit your details',
        icon: 'bi-person-circle',
        color: 'text-success',
        route: '/myProfile'
      },
      {
        title: 'Change Password',
        description: 'Update your login password',
        icon: 'bi-key-fill',
        color: 'text-danger',
        route: '/changePassword'
      }
    ],

    // KIOSK
    kiosk: [
      {
        title: 'Get Marksheet',
        description: 'Search student marksheet',
        icon: 'bi-search',
        color: 'text-primary',
        route: '/getMarksheet'
      },
      {
        title: 'Merit List',
        description: 'View merit rankings',
        icon: 'bi-trophy-fill',
        color: 'text-success',
        route: '/marksheetMeritList'
      },
      {
        title: 'My Profile',
        description: 'View and edit your details',
        icon: 'bi-person-circle',
        color: 'text-info',
        route: '/myProfile'
      },
      {
        title: 'Change Password',
        description: 'Update your login password',
        icon: 'bi-key-fill',
        color: 'text-warning',
        route: '/changePassword'
      }
    ],

    // GUEST
    guest: [
      {
        title: 'Login',
        description: 'Sign in to your account',
        icon: 'bi-box-arrow-in-right',
        color: 'text-primary',
        route: '/login'
      },
      {
        title: 'Register',
        description: 'Create a new account',
        icon: 'bi-person-plus-fill',
        color: 'text-success',
        route: '/signup'
      },
      {
        title: 'Get Marksheet',
        description: 'Search for a marksheet',
        icon: 'bi-search',
        color: 'text-info',
        route: '/getMarksheet'
      }
    ]

  };

  // Select the appropriate card list for the logged-in role.
  get dashboardCards(): DashboardCard[] {
    if (!this.isLoggedIn) return this.cardsByRole['guest'];
    if (this.isAdmin) return this.cardsByRole['admin'];
    if (this.isStudent) return this.cardsByRole['student'];
    if (this.isCollege) return this.cardsByRole['college'];
    if (this.isKiosk) return this.cardsByRole['kiosk'];
    return [];
  }

}
