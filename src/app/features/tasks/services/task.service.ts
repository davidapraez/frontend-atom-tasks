import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task, CreateTaskDto, UpdateTaskDto } from '../../../core/models/task.model';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/tasks`;

  getByUser(userId: string): Observable<Task[]> {
    return this.http.get<Task[]>(this.base, { params: { userId } });
  }

  create(data: CreateTaskDto): Observable<Task> {
    return this.http.post<Task>(this.base, data);
  }

  update(id: string, data: UpdateTaskDto): Observable<Task> {
    return this.http.put<Task>(`${this.base}/${id}`, data);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
