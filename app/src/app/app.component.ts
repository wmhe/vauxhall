import { Component, OnInit, inject } from '@angular/core';

import { CommonModule } from '@angular/common';
import { Resource } from './resource';
import { ResourceService } from './resource.service';
import { ResourceComponent } from './resource/resource.component';
import { SigninComponent } from './signin/signin.component';
import { RouterModule } from '@angular/router';
import { SignupComponent } from './signup/signup.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    ResourceComponent,
    SigninComponent,
    RouterModule,
    SignupComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private resourceService = inject(ResourceService);

  resources: Resource[] = [];

  ngOnInit(): void {
    this.loadResources();
  }

  loadResources(): void {
    if (localStorage.getItem('accessToken') == null) {
      return;
    }
    this.resourceService.getResources().subscribe((data) => {
      this.resources = data;
    });
  }

  createResource(resource: Resource): void {
    this.resourceService.createResource(resource).subscribe(() => {
      this.loadResources();
    });
  }

  updateResource(resource: Resource): void {
    this.resourceService.updateResource(resource.id, resource).subscribe(() => {
      this.loadResources();
    });
  }

  deleteResource(id: number): void {
    this.resourceService.deleteResource(id).subscribe(() => {
      this.loadResources();
    });
  }
}
