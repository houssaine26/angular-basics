import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe} from '@angular/common';

@Component({
  selector: 'app-user',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './user.html',
  styleUrl: './user.css'
})
export class User {

  name = 'Houssaine';
  disabled = true;

  rename() {
    this.name = 'Houssaïn';
  }

  delete() {
    this.name = '';
  }
  tasks = [
    { id: 1, title: 'Lire le cours', dueDate: '2026-11-15', done: false },
    { id: 2, title: 'Faire l exercice', dueDate: '2026-11-20', done: true },
    { id: 3, title: 'Réviser Angular', dueDate: '2026-11-25', done: false }
  ];

  changeDate(task: any, event: Event) {
    task.dueDate = (event.target as HTMLInputElement).value;
  }

  editIndex = -1;
  nextId = 4;

  addTask(title: string, dueDate: string) {
    if (title.trim() === '') return;
    this.tasks.push({ id: this.nextId, title: title, dueDate: dueDate, done: false });
    this.nextId++;
  }

  deleteFirst() {
    this.tasks.shift();
  }

  deleteLast() {
    this.tasks.pop();
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
  }

  editTask(index: number) {
    this.editIndex = index;
  }

  saveTask(index: number, event: Event) {
    this.tasks[index].title = (event.target as HTMLInputElement).value;
    this.editIndex = -1;
  }

}
