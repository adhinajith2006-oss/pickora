import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs {
  private builder = inject(FormBuilder);
  form = this.builder.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/.*\S.*\S.*/)]],
    email: [
      '',
      [Validators.required, Validators.email, Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)],
    ],
    subject: ['', [Validators.required, Validators.pattern(/.*\S.*/)]],
    message: [
      '',
      [Validators.required, Validators.minLength(10), Validators.pattern(/[\s\S]*\S[\s\S]*/)],
    ],
  });
  fields = this.form.controls;
  checked = false;

  check() {
    this.form.markAllAsTouched();
    this.checked = this.form.valid;
  }
  reset() {
    this.form.reset();
    this.checked = false;
  }
}
