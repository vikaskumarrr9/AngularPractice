import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Test } from './test/test';
import { NewComp } from './new-comp/new-comp';
import { ParentComp } from './parent-comp/parent-comp';
import { ChildComp } from './child-comp/child-comp';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Test, NewComp, ParentComp, ChildComp ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
