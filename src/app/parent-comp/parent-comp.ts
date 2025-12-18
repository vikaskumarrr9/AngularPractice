import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-parent-comp',
  imports: [],
  templateUrl: './parent-comp.html',
  styleUrl: './parent-comp.css',
})
export class ParentComp {
  usernames = signal([
    { id: 1, name: 'Do Angular', email: 'ang@ang.com', role: 'SDE' },
    { id: 2, name: 'Do Angular Again', email: 'ang@ang.com', role: 'SDE' },
  ]);
}
