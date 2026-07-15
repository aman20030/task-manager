import { Injectable,inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Task } from '../models/task.model';
import { Dashboard } from '../models/dashboard.model';

@Injectable({
  providedIn:'root'
})
export class TaskService{

  private http=inject(HttpClient);

  api = "https://task-manager-70id.onrender.com/tasks";

  getTasks():Observable<Task[]>{
    return this.http.get<Task[]>(this.api);
  }

  addTask(task:Task):Observable<Task>{
    return this.http.post<Task>(this.api,task);
  }

  completeTask(id:number):Observable<Task>{
    return this.http.put<Task>(`${this.api}/${id}`,{});
  }

  deleteTask(id:number){
    return this.http.delete(`${this.api}/${id}`);
  }

  getDashboard():Observable<Dashboard>{
    return this.http.get<Dashboard>(`${this.api}/dashboard`);
  }

}
