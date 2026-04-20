import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';

import { Task, UpdateTaskDto, TaskFilter } from '../../core/models/task.model';
import { AuthService } from '../../core/services/auth.service';
import { TaskService } from './services/task.service';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskCardComponent } from './components/task-card/task-card.component';
import { TaskFilterComponent } from './components/task-filter/task-filter.component';
import { TaskEditDialogComponent } from './components/task-edit-dialog/task-edit-dialog.component';
import { ConfirmDialogComponent } from '../../shared/components/confirm-dialog/confirm-dialog.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { CreateTaskDto } from '../../core/models/task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    TaskFormComponent,
    TaskCardComponent,
    TaskFilterComponent,
    LoadingSpinnerComponent,
  ],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss',
})
export class TasksComponent implements OnInit {
  private readonly taskService = inject(TaskService);
  private readonly authService = inject(AuthService);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  readonly currentUser = this.authService.currentUser;

  private readonly allTasks = signal<Task[]>([]);
  private readonly activeFilter = signal<TaskFilter>({
    search: '',
    status: 'all',
    category: 'all',
  });

  loading = false;

  readonly filteredTasks = computed(() => {
    const tasks = this.allTasks();
    const { search, status, category } = this.activeFilter();

    return tasks.filter((task) => {
      const matchSearch = !search ||
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchStatus =
        status === 'all' ||
        (status === 'completed' && task.completed) ||
        (status === 'pending' && !task.completed);

      const matchCategory = category === 'all' || task.category === category;

      return matchSearch && matchStatus && matchCategory;
    });
  });

  readonly stats = computed(() => {
    const tasks = this.allTasks();
    return {
      total:     tasks.length,
      pending:   tasks.filter(t => !t.completed).length,
      completed: tasks.filter(t => t.completed).length,
    };
  });

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    const userId = this.currentUser()?.id;
    if (!userId) return;

    this.loading = true;
    this.taskService.getByUser(userId).subscribe({
      next: (tasks) => {
        this.allTasks.set(tasks);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snackBar.open('Error al cargar tareas.', 'Cerrar', { duration: 3000 });
      },
    });
  }

  onFilterChange(filter: TaskFilter): void {
    this.activeFilter.set(filter);
  }

  onAddTask(data: Pick<CreateTaskDto, 'title' | 'description' | 'category'>): void {
    const userId = this.currentUser()?.id;
    if (!userId) return;

    this.taskService.create({ userId, ...data }).subscribe({
      next: (task) => {
        this.allTasks.update(tasks => [task, ...tasks]);
        this.snackBar.open('Tarea creada.', '', { duration: 2000 });
      },
      error: () => {
        this.snackBar.open('Error al crear la tarea.', 'Cerrar', { duration: 3000 });
      },
    });
  }

  onToggleComplete(task: Task): void {
    this.taskService.update(task.id, { completed: !task.completed }).subscribe({
      next: (updated) => {
        this.allTasks.update(tasks => tasks.map(t => t.id === updated.id ? updated : t));
      },
      error: () => {
        this.snackBar.open('Error al actualizar la tarea.', 'Cerrar', { duration: 3000 });
      },
    });
  }

  onEditTask(task: Task): void {
    const ref = this.dialog.open(TaskEditDialogComponent, {
      width: '500px',
      data: task,
    });

    ref.afterClosed().subscribe((result: UpdateTaskDto | null) => {
      if (!result) return;
      this.taskService.update(task.id, result).subscribe({
        next: (updated) => {
          this.allTasks.update(tasks => tasks.map(t => t.id === updated.id ? updated : t));
          this.snackBar.open('Tarea actualizada.', '', { duration: 2000 });
        },
        error: () => {
          this.snackBar.open('Error al actualizar la tarea.', 'Cerrar', { duration: 3000 });
        },
      });
    });
  }

  onDeleteTask(task: Task): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      width: '380px',
      data: {
        title: 'Eliminar tarea',
        message: `¿Estás seguro de que deseas eliminar "${task.title}"?`,
        confirmLabel: 'Eliminar',
        cancelLabel: 'Cancelar',
      },
    });

    ref.afterClosed().subscribe((confirmed: boolean) => {
      if (!confirmed) return;
      this.taskService.delete(task.id).subscribe({
        next: () => {
          this.allTasks.update(tasks => tasks.filter(t => t.id !== task.id));
          this.snackBar.open('Tarea eliminada.', '', { duration: 2000 });
        },
        error: () => {
          this.snackBar.open('Error al eliminar la tarea.', 'Cerrar', { duration: 3000 });
        },
      });
    });
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  trackById(_: number, task: Task): string {
    return task.id;
  }
}
