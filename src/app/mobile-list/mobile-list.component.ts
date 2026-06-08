import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MobileService } from '../mobile.service';

@Component({
  selector: 'app-mobile-list',
  templateUrl: './mobile-list.component.html',
  styleUrls: ['./mobile-list.component.css']
})
export class MobileListComponent implements OnInit {
  mobiles: any[] = [];
  editForm: any = null;
  error = '';
  successMessage = '';
  pendingDeleteMobile: any | null = null;
  isSaving = false;
  messageTimer: any = null;

  constructor(private mobileService: MobileService, private router: Router) {}

  ngOnInit(): void {
    this.loadMobiles();
  }

  loadMobiles(): void {
    this.mobileService.getMobiles().subscribe({
      next: data => this.mobiles = data,
      error: err => this.error = 'Could not load mobiles.'
    });
  }

  startEdit(mobile: any): void {
    this.editForm = { ...mobile };
    this.error = '';
    this.successMessage = '';
  }

  saveEdit(): void {
    if (!this.editForm || !this.editForm.id) {
      return;
    }

    this.isSaving = true;
    this.mobileService.updateMobile(this.editForm.id, this.editForm).subscribe({
      next: () => {
        this.isSaving = false;
        this.editForm = null;
        this.successMessage = 'Mobile updated successfully.';
        this.loadMobiles();
      },
      error: err => {
        this.isSaving = false;
        this.error = 'Could not update mobile.';
      }
    });
  }

  startDelete(mobile: any): void {
    this.pendingDeleteMobile = mobile;
    this.error = '';
    this.successMessage = '';
  }

  cancelDelete(): void {
    this.pendingDeleteMobile = null;
  }

  confirmDelete(): void {
    if (!this.pendingDeleteMobile || !this.pendingDeleteMobile.id) {
      return;
    }

    this.mobileService.deleteMobile(this.pendingDeleteMobile.id).subscribe({
      next: () => {
        this.showSuccess('Mobile deleted permanently.');
        this.pendingDeleteMobile = null;
        this.loadMobiles();
      },
      error: err => {
        this.showError('Could not delete mobile.');
        this.pendingDeleteMobile = null;
      }
    });
  }

  private clearMessageTimer(): void {
    if (this.messageTimer) {
      clearTimeout(this.messageTimer);
      this.messageTimer = null;
    }
  }

  private showSuccess(message: string): void {
    this.clearMessageTimer();
    this.successMessage = message;
    this.error = '';
    if (message) {
      this.messageTimer = setTimeout(() => this.successMessage = '', 10000);
    }
  }

  private showError(message: string): void {
    this.clearMessageTimer();
    this.error = message;
    this.successMessage = '';
    if (message) {
      this.messageTimer = setTimeout(() => this.error = '', 10000);
    }
  }

  goToAdd(): void {
    this.router.navigate(['/']);
  }
}
