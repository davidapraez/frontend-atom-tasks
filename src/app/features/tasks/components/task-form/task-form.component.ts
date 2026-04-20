import { Component, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CreateTaskDto, TASK_CATEGORIES } from '../../../../core/models/task.model';
import { getFieldError } from '../../../../shared/helpers/form.helper';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
})
export class TaskFormComponent {
  @Output() taskSubmit = new EventEmitter<Pick<CreateTaskDto, 'title' | 'description' | 'category'>>();

  private readonly fb = inject(FormBuilder);
  readonly categories = TASK_CATEGORIES;

  form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(500)]],
    category: ['otro'],
  });

  getError(field: string): string {
    return getFieldError(this.form.get(field));
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.taskSubmit.emit({
      title: this.form.value.title!,
      description: this.form.value.description!,
      category: this.form.value.category as CreateTaskDto['category'],
    });
    this.form.reset({ category: 'otro' });
  }
}
