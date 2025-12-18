import { Component, Input, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child-comp',
  imports: [FormsModule],
  templateUrl: './child-comp.html',
  styleUrl: './child-comp.css',
})
export class ChildComp {
  @Input() usernames = signal([
    { id: 1, name: 'Do Angular', email: 'ang@ang.com', role: 'SDE' },
    { id: 2, name: 'Do Angular Again', email: 'ang@ang.com', role: 'SDE' },
  ]);
}
