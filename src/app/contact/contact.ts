import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class ContactComponent {
  submitted = false;
  submitting = false;

  form = {
    name: '',
    phone: '',
    email: '',
    business: '',
    service: '',
    message: ''
  };

  services = [
    { value: '', label: 'Select a Service' },
    { value: 'business', label: 'Business Website' },
    { value: 'ecommerce', label: 'E-commerce Website' },
    { value: 'landing', label: 'Landing Page' },
    { value: 'seo', label: 'SEO Optimization' },
    { value: 'maintenance', label: 'Website Maintenance' }
  ];

  submitForm() {
    if (this.form.name && this.form.email) {
      this.submitting = true;
      // Simulate API call
      setTimeout(() => {
        this.submitted = true;
        this.submitting = false;
      }, 1500);
    }
  }

  resetForm() {
    this.submitted = false;
    this.form = {
      name: '', phone: '', email: '', business: '', service: '', message: ''
    };
  }
}
