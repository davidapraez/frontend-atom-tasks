import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Task, UpdateTaskDto, TASK_CATEGORIES } from '../../../../core/models/task.model';
import { getFieldError } from '../../../../shared/helpers/form.helper';

@Component({
  selector: 'app-task-edit-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './task-edit-dialog.component.html',
  styleUrl: './task-edit-dialog.component.scss',
})
export class TaskEditDialogComponent {
  private readonly fb = inject(FormBuilder);
  readonly categories = TASK_CATEGORIES;

  form = this.fb.group({
    title:       [this.data.title,       [Validators.required, Validators.maxLength(100)]],
    description: [this.data.description, [Validators.required, Validators.maxLength(500)]],
    category:    [this.data.category ?? 'otro'],
  });

  constructor(
    public dialogRef: MatDialogRef<TaskEditDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Task
  ) {}

  getError(field: string): string {
    return getFieldError(this.form.get(field));
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const result: UpdateTaskDto = {
      title:       this.form.value.title!,
      description: this.form.value.description!,
      category:    this.form.value.category as UpdateTaskDto['category'],
    };
    this.dialogRef.close(result);
  }

  onCancel(): void {
    this.dialogRef.close(null);
  }
}
