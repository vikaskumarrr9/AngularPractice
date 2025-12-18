import { Component, Injectable, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-comp',
  imports: [FormsModule],
  templateUrl: './new-comp.html',
  styleUrl: './new-comp.css',
})
export class NewComp {
  isVisible = signal(false);
  user = signal({ name: 'Vikas' });
  // tasks = signal({ name: 'Vikas' });
  tasks = signal([
    { id: 1, title: 'Do Angular' },
    { id: 2, title: 'Do Angular Again' },
  ]);
  counter = signal(1);


  addTask(){
    
  }

  increase() {
    // this.counter.set(count => count + 1));
    this.counter.update((count) => count + 1);
  }

  decrease() {
    this.counter.update((count) => count - 1);
  }

  ngOnInit() {
    setTimeout(() => {
      this.isVisible.set(true);
    }, 5000);
  }

  ngAfterViewInit() {
    this.increase();
  }
}
