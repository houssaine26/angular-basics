import { Component } from '@angular/core';
import { PersonCard } from './person-card/person-card';

@Component({
  imports: [PersonCard],
  selector: 'app-person-list',
  styleUrl: './person-list.css',
  templateUrl: './person-list.html',
})
export class PersonList {
  persons = [
    { name: 'Houssaine', email: 'houssaine@mail.com', age: 25 },
    { name: 'Sara', email: 'sara@mail.com', age: 30 },
    { name: 'Yassine', email: 'yassine@mail.com', age: 28 },
  ];
}
