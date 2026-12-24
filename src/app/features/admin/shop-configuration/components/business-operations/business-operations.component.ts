import { Component, input, output, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-business-operations',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './business-operations.component.html',
  styleUrl: './business-operations.component.scss'
})
export class BusinessOperationsComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = input<FormGroup>(this.fb.group({}));
  readonly showDeliveryOnly = input<boolean>(false);
  readonly save = output<any>();

  readonly workingDaysOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  readonly weeklyHolidayOptions = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'No fixed holiday'];

  toggleWorkingDay(day: string): void {
    const control = this.form().controls['workingDays'];
    const selected = Array.isArray(control?.value) ? [...control.value] : [];
    const index = selected.indexOf(day);
    if (index >= 0) selected.splice(index, 1);
    else selected.push(day);
    control.setValue(selected);
    control.markAsDirty();
  }

  isWorkingDaySelected(day: string): boolean {
    const value = this.form().controls['workingDays']?.value;
    return Array.isArray(value) && value.includes(day);
  }

  onSave(): void {
    if (this.form().invalid) {
      this.form().markAllAsTouched();
      return;
    }

    // TODO: Replace with actual API call when backend is ready
    // API Endpoint: PUT Store/UpdateOperations
    // Body: { storeId, operations: form value }
    // this.http.put(`${environment.BaseUrl}Store/UpdateOperations`, { storeId, operations: this.form().getRawValue() }).subscribe(...)
    console.log('Saving business operations:', this.form().getRawValue());

    this.save.emit(this.form().getRawValue());
  }
}
