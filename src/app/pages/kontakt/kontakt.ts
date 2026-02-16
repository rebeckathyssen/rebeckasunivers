import { Component, ChangeDetectionStrategy, signal, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-kontakt',
  imports: [ReactiveFormsModule],
  templateUrl: './kontakt.html',
  styleUrl: './kontakt.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class KontaktComponent {
  private fb = inject(FormBuilder);
  
  contactForm: FormGroup;
  isSubmitting = signal(false);
  showSuccess = signal(false);
  showError = signal(false);

  constructor() {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.showError.set(false);
    
    // Simulate API call - replace with your actual contact service
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.showSuccess.set(true);
      this.contactForm.reset();
      
      setTimeout(() => {
        this.showSuccess.set(false);
      }, 5000);
    }, 1000);
  }

  getErrorMessage(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'Dette felt er påkrævet';
    }
    if (field?.hasError('email')) {
      return 'Ugyldig email adresse';
    }
    if (field?.hasError('minlength')) {
      const minLength = field.getError('minlength').requiredLength;
      return `Minimum ${minLength} tegn påkrævet`;
    }
    
    return '';
  }

  hasError(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field?.invalid && (field?.dirty || field?.touched));
  }
}
