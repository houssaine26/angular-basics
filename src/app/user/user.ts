import { Component, signal, computed, effect, ChangeDetectionStrategy } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-user',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './user.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './user.css',
})
export class User {
  name = signal('Houssaine');
  disabled = true;

  tasks = signal([
    { id: 1, title: 'Lire le cours', dueDate: '2026-11-15', done: false },
    { id: 2, title: 'Faire l exercice', dueDate: '2026-11-20', done: true },
    { id: 3, title: 'Réviser Angular', dueDate: '2026-11-25', done: false },
  ]);

  newTitle = signal('');
  editIndex = signal(-1);
  nextId = 4;

  canAdd = computed(() => this.newTitle().trim() !== '');
  doneCount = computed(() => this.tasks().filter((t) => t.done).length);

  constructor() {
    effect(() => {
      console.log('Typing:', this.newTitle());
    });
  }

  rename() {
    this.name.set('Houssaïn');
  }

  delete() {
    this.name.set('');
  }

  changeDate(task: any, event: Event) {
    const date = (event.target as HTMLInputElement).value;
    this.tasks.update((arr) => arr.map((t) => (t.id === task.id ? { ...t, dueDate: date } : t)));
  }

  addTask(title: string, dueDate: string) {
    if (title.trim() === '') return;
    this.tasks.update((arr) => [...arr, { id: this.nextId, title, dueDate, done: false }]);
    this.nextId++;
    this.newTitle.set('');
  }

  deleteFirst() {
    this.tasks.update((arr) => arr.slice(1));
  }

  deleteLast() {
    this.tasks.update((arr) => arr.slice(0, -1));
  }

  removeTask(index: number) {
    this.tasks.update((arr) => arr.filter((t, i) => i !== index));
  }

  editTask(index: number) {
    this.editIndex.set(index);
  }

  saveTask(index: number, event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.tasks.update((arr) => arr.map((t, i) => (i === index ? { ...t, title: value } : t)));
    this.editIndex.set(-1);
  }
}
