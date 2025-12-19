import { Component,OnInit } from '@angular/core';
import {NgForm} from '@angular/forms';
import { Task } from './task.model';
@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrl: './todolist.component.css'
})
export class TodolistComponent implements OnInit{
priorityOptions = ['High', 'Medium', 'Low']; 
  TaskArray :Task[] = [
    { TaskName: 'Work', isCompleted: false, isEditable: false, priority: 'Medium', dueDate: null }
  ];
  filterStatus = 'All'; 
  searchTerm = ''; 


constructor(){}
ngOnInit():void{

}
OnSubmit(form:NgForm){
const task = form.value;
    this.TaskArray.push({
      TaskName: task.task,
      isCompleted: false,
      isEditable: false,
      priority: task.priority,
      dueDate: task.dueDate ? new Date(task.dueDate) : null
});
form.reset();

}
OnCheck(index:number){

this.TaskArray[index].isCompleted=!this.TaskArray[index].isCompleted;
}
OnDelete(index:number){

this.TaskArray.splice(index,1);
}
OnEdit(index:number){
this.TaskArray[index].isEditable=true;

}
OnSave(index:number,newtask:string){
this.TaskArray[index].TaskName=newtask;
this.TaskArray[index].isEditable=false;

}
getFilteredTasks() {
    return this.TaskArray.filter(task => {
      if (this.filterStatus === 'All') {
        return true;
      } else if (this.filterStatus === 'Completed') {
        return task.isCompleted;
      } else if (this.filterStatus === 'Incomplete') {
        return !task.isCompleted;
      }
      return false;
    }).filter(task => {
      return task.TaskName.toLowerCase().includes(this.searchTerm.toLowerCase());
    });
  }

  
  sortTasks(property: keyof Task) {
  this.TaskArray.sort((a, b) => {
    if (a[property] === null || b[property] === null) {
   
      return 0;
    }
    if (typeof a[property] === 'string' && typeof b[property] === 'string') {
      return a[property].localeCompare(b[property]);
    }
    if (typeof a[property] === 'number' && typeof b[property] === 'number') {
      return a[property] - b[property];
    }
    return 0;
  });
  }
}
