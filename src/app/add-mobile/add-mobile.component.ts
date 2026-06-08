import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { MobileService } from '../mobile.service';

@Component({
  selector: 'app-add-mobile',
  templateUrl: './add-mobile.component.html',
  styleUrls: ['./add-mobile.component.css']
})
export class AddMobileComponent implements OnInit {
  mobiles: any[] = [];
  mobileForm: any = { name: '', price: '', ram: '', storage: '' };
  isSaving = false;
  error = '';
  successMessage = '';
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

  addMobile(): void {
    if (!this.mobileForm.name) {
      return;
    }

    this.isSaving = true;
    this.showError('');
    this.showSuccess('');

    this.mobileService.addMobile(this.mobileForm).subscribe({
      next: () => {
        this.isSaving = false;
        this.showSuccess('Your mobile information was added successfully.');
        this.mobileForm = { name: '', price: '', ram: '', storage: '' };
        this.loadMobiles();
      },
      error: err => {
        this.isSaving = false;
        this.showError('Could not add mobile.');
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

  goToList(): void {
    this.router.navigate(['/list']);
  }
}
