import { Component, input, output, signal, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shop-images-documents',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './shop-images-documents.component.html',
  styleUrl: './shop-images-documents.component.scss'
})
export class ShopImagesDocumentsComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = input<FormGroup>(this.fb.group({}));
  readonly save = output<any>();

  readonly logoPreview = signal('');
  readonly coverPreview = signal('');
  readonly galleryPreview = signal<string[]>([]);
  readonly logoFileName = signal('');
  readonly coverFileName = signal('');
  readonly galleryFileNames = signal<string[]>([]);

  onDocumentSelected(event: Event, controlName: 'logo' | 'coverImage' | 'gstCertificate' | 'businessLicense' | 'shopPhoto'): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type) || file.size > 5 * 1024 * 1024) {
      alert('Choose a PDF, JPG, PNG or WebP file smaller than 5 MB.');
      input.value = '';
      return;
    }

    const control = this.form().controls[controlName];
    if (control) {
      control.setValue(file);
      control.markAsTouched();
    }
    if (controlName === 'logo') {
      this.logoFileName.set(file.name);
      if (file.type.startsWith('image/')) this.readPreview(file, this.logoPreview);
    } else if (controlName === 'coverImage') {
      this.coverFileName.set(file.name);
      if (file.type.startsWith('image/')) this.readPreview(file, this.coverPreview);
    }
  }

  onGallerySelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = Array.from(input.files ?? [])
      .filter(file => file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024)
      .slice(0, 8);
    this.form().controls['galleryImages'].setValue(files);
    this.galleryFileNames.set(files.map(file => file.name));
    this.galleryPreview.set([]);
    files.forEach(file => this.readPreview(file, value => {
      this.galleryPreview.update(current => [...current, value]);
    }));
  }

  private readPreview(file: File, target: { set(value: string): void }): void;
  private readPreview(file: File, target: (value: string) => void): void;
  private readPreview(file: File, target: any): void {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof target === 'function') target(String(reader.result));
      else target.set(String(reader.result));
    };
    reader.readAsDataURL(file);
  }

  clearFile(controlName: 'logo' | 'coverImage' | 'gstCertificate' | 'businessLicense' | 'shopPhoto'): void {
    const control = this.form().controls[controlName];
    if (control) {
      control.setValue(null);
    }
    if (controlName === 'logo') {
      this.logoFileName.set('');
      this.logoPreview.set('');
    } else if (controlName === 'coverImage') {
      this.coverFileName.set('');
      this.coverPreview.set('');
    }
  }

  clearGallery(): void {
    const galleryControl = this.form().controls['galleryImages'];
    if (galleryControl) {
      galleryControl.setValue([]);
    }
    this.galleryFileNames.set([]);
    this.galleryPreview.set([]);
  }

  onSave(): void {
    // Prepare FormData for file upload
    const formData = new FormData();
    const formValue = this.form().getRawValue();

    for (const key of ['logo', 'coverImage', 'gstCertificate', 'businessLicense', 'shopPhoto'] as const) {
      const file = formValue[key];
      if (file) formData.append(key, file);
    }
    for (const file of formValue.galleryImages ?? []) {
      formData.append('galleryImages', file);
    }

    // TODO: Replace with actual API call when backend is ready
    // API Endpoint: PUT Store/UpdateDocuments
    // Body: FormData with files
    // this.http.put(`${environment.BaseUrl}Store/UpdateDocuments`, formData).subscribe(...)
    console.log('Saving documents:', formData);

    this.save.emit(formData);
  }
}
