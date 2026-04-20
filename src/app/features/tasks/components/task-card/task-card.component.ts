import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Task, TASK_CATEGORIES, TaskCategoryOption } from '../../../../core/models/task.model';
import { formatDate } from '../../../../shared/helpers/date.helper';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatCheckboxModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
  ],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss',
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  @Output() toggleComplete = new EventEmitter<Task>();
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<Task>();

  formatDate = formatDate;

  get categoryInfo(): TaskCategoryOption {
    return TASK_CATEGORIES.find(c => c.value === this.task.category)
      ?? TASK_CATEGORIES[TASK_CATEGORIES.length - 1];
  }

  onToggle(): void { this.toggleComplete.emit(this.task); }
  onEdit(): void { this.edit.emit(this.task); }
  onDelete(): void { this.delete.emit(this.task); }
}
