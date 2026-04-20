import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TaskService } from './task.service';
import { Task } from '../../../core/models/task.model';
import { environment } from '../../../../environments/environment';

const mockTask: Task = {
  id: 'task-1',
  userId: 'user-1',
  title: 'Tarea de prueba',
  description: 'Descripción',
  completed: false,
  createdAt: new Date('2026-04-18'),
};

describe('TaskService', () => {
  let service: TaskService;
  let httpMock: HttpTestingController;
  const base = `${environment.apiUrl}/tasks`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TaskService],
    });
    service = TestBed.inject(TaskService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('se crea correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('getByUser hace GET con el userId como query param', () => {
    service.getByUser('user-1').subscribe((tasks) => {
      expect(tasks).toEqual([mockTask]);
    });

    const req = httpMock.expectOne(`${base}?userId=user-1`);
    expect(req.request.method).toBe('GET');
    req.flush([mockTask]);
  });

  it('create hace POST con los datos de la tarea', () => {
    const dto = { userId: 'user-1', title: 'Nueva', description: 'Desc' };
    service.create(dto).subscribe((task) => {
      expect(task).toEqual(mockTask);
    });

    const req = httpMock.expectOne(base);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(dto);
    req.flush(mockTask);
  });

  it('update hace PUT al endpoint correcto', () => {
    const changes = { completed: true };
    service.update('task-1', changes).subscribe((task) => {
      expect(task.completed).toBeTrue();
    });

    const req = httpMock.expectOne(`${base}/task-1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(changes);
    req.flush({ ...mockTask, completed: true });
  });

  it('delete hace DELETE al endpoint correcto', () => {
    service.delete('task-1').subscribe();

    const req = httpMock.expectOne(`${base}/task-1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
