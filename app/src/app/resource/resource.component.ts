import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Resource } from '../resource';

@Component({
  selector: 'app-resource',
  imports: [],
  templateUrl: './resource.component.html',
  styleUrl: './resource.component.css',
})
export class ResourceComponent {
  editable = false;

  @Input() resource!: Resource;
  @Output() update = new EventEmitter<Resource>();
  @Output() delete = new EventEmitter<number>();

  updateResource(resource: Resource): void {
    this.update.emit(resource);
  }

  deleteResource(id: number): void {
    this.delete.emit(id);
  }
}
