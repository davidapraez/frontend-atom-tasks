import { Component, Output, EventEmitter, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { TaskFilter, TaskCategory, TASK_CATEGORIES } from '../../../../core/models/task.model';
import { AutoFocusDirective } from '../../../../shared/directives/auto-focus.directive';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonToggleModule,
    MatChipsModule,
    MatButtonModule,
    AutoFocusDirective,
  ],
  templateUrl: './task-filter.component.html',
  styleUrl: './task-filter.component.scss',
})
export class TaskFilterComponent implements OnInit, OnDestroy {
  @Output() filterChange = new EventEmitter<TaskFilter>();

  private readonly fb = inject(FormBuilder);
  private readonly destroy$ = new Subject<void>();

  readonly categories = TASK_CATEGORIES;

  form = this.fb.group({
    search: [''],
    status: ['all'],
    category: ['all'],
  });

  ngOnInit(): void {
    this.form.valueChanges.pipe(
      debounceTime(250),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe((value) => {
      this.filterChange.emit({
        search: value.search ?? '',
        status: (value.status ?? 'all') as TaskFilter['status'],
        category: (value.category ?? 'all') as TaskCategory | 'all',
      });
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  clearSearch(): void {
    this.form.patchValue({ search: '' });
  }

  selectCategory(value: string): void {
    this.form.patchValue({ category: value });
  }

  get selectedCategory(): string {
    return this.form.value.category ?? 'all';
  }
}
