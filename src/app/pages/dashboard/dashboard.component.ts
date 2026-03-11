import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { LucideAngularModule } from 'lucide-angular';
import { EmployeeFormComponent } from "./employee-form/employee-form.component";
import { DashboardStateService } from '../../services/dashboard-state.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-dashboard',
  standalone: true, 
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    LucideAngularModule,
    LucideAngularModule,
], 
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  searchQuery = '';
  employee: any[] = [];
  pagedEmployees: any[] = [];
  filteredEmployees: any[] = [];
  isModalOpen = false;
  selectedUser: any = null;
  itemsPerPageOptions = [5, 10, 20, 50];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  status_active: any; 
  status_inactive: any; 
  totalPages: number = 0;
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  constructor(
    private userService: EmployeeService,
    private router: Router,
    private dashboardState: DashboardStateService
  ) {}

  ngOnInit(): void {
    this.dashboardState.searchQuery$.subscribe(q => {
      this.searchQuery = q;
    });

    this.dashboardState.currentPage$.subscribe(p => {
      this.currentPage = p;
    });

    this.dashboardState.itemsPerPage$.subscribe(i => {
      this.itemsPerPage = i;
    });

    this.dashboardState.sortColumn$.subscribe(col => {
      this.sortColumn = col;
    });

    this.dashboardState.sortDirection$.subscribe(dir => {
      this.sortDirection = dir;
    });

    this.getListEmployee();
  }

  getListEmployee() {
    this.userService.getUsers().subscribe(data => {
      this.employee = data;
      this.status_active = this.employee.filter(item => item.status === 'Active').length;
      this.status_inactive = this.employee.filter(item => item.status !== 'Active').length;
      
      this.totalPages = Math.ceil(this.employee.length / this.itemsPerPage);
      this.setPage(1);
      this.filteredEmployees = data;
      this.applyFilter();
    });
  }

  setPage(page: number) {
    if (page < 1 || page > this.totalPages) return;

    this.currentPage = page;
    this.dashboardState.setPage(page);

    const startIndex = (page - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.pagedEmployees = this.filteredEmployees.slice(startIndex, endIndex);
  }

  updatePagination() {
    this.totalPages = Math.ceil(this.filteredEmployees.length / this.itemsPerPage);
    this.setPage(1);
  }
  
  applyFilter() {
    this.dashboardState.setSearch(this.searchQuery);

    const terms = this.searchQuery.toLowerCase().split(' ').filter(t => t);

    if (terms.length === 0) {
      this.filteredEmployees = [...this.employee];
    } else {
      this.filteredEmployees = this.employee.filter(item =>
        terms.every(term =>
          item.firstName.toLowerCase().includes(term) ||
          item.lastName.toLowerCase().includes(term)
        )
      );
    }

    this.totalPages = Math.ceil(this.filteredEmployees.length / this.itemsPerPage);
    this.setPage(this.currentPage);
  }

  sortData(column: string) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }

    this.dashboardState.setSort(this.sortColumn, this.sortDirection);

    this.filteredEmployees.sort((a, b) => {
      const valA = a[column]?.toString().toLowerCase() || '';
      const valB = b[column]?.toString().toLowerCase() || '';
      return this.sortDirection === 'asc'
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    });

    this.setPage(this.currentPage);
  }

  onDelete(employee: any) {
    Swal.fire({
      title: 'Delete Employee?',
      text: `Are you sure you want to delete ${employee.firstName} ${employee.lastName}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626', // merah
      cancelButtonColor: '#6b7280',  // abu
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel'
    }).then((result) => {

      if (result.isConfirmed) {
        this.userService.deleteUser(employee.id).then(() => {

          Swal.fire({
            icon: 'error',
            title: 'Deleted',
            text: 'Employee successfully deleted',
            timer: 1500,
            showConfirmButton: false
          });

          this.getListEmployee();
        });

      }

    });
  }

  openAddModal() {
    this.router.navigate(['employee-create']);
  }

  openEditModal(user: any) {
    this.router.navigate(
      ['employee-update'],
      { queryParams: { data: JSON.stringify(user) } }
    );
  }

  openDetailModal(user: any) {
    this.router.navigate(
      ['employee-detail'],
      { queryParams: { data: JSON.stringify(user) } }
    );
  }

  handleSave(user: any) {
    if (user.id) {
      this.userService.updateUser(user.id, user).then(() => {
        this.getListEmployee();
        this.isModalOpen = false;
      });
    } else {
      this.userService.addUser(user).then(() => {
        this.getListEmployee();
        this.isModalOpen = false;
      });
    }
  }

  handleClose() {
    this.isModalOpen = false;
  }
}
