import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Resource } from './resource';

@Injectable({
  providedIn: 'root',
})
export class ResourceService {
  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:8080/resources';

  getResources(): Observable<Resource[]> {
    let headers = new HttpHeaders().set(
      'Authorization',
      `Bearer ${localStorage.getItem('accessToken')}`
    );
    return this.http
      .get<GetResources>(this.baseUrl, { headers: headers })
      .pipe(map((response) => response._embedded.resourceList));
  }

  getResource(id: number): Observable<Resource> {
    let headers = new HttpHeaders().set(
      'Authorization',
      `Bearer ${localStorage.getItem('accessToken')}`
    );
    return this.http.get<Resource>(`${this.baseUrl}/${id}`, {
      headers: headers,
    });
  }

  createResource(resource: Resource): Observable<Resource> {
    let headers = new HttpHeaders()
      .set('Content-Type', 'application/json')
      .set('Authorization', `Bearer ${localStorage.getItem('accessToken')}`);
    return this.http.post<Resource>(this.baseUrl, JSON.stringify(resource), {
      headers: headers,
    });
  }

  updateResource(id: number, resourceData: Resource): Observable<Resource> {
    let headers = new HttpHeaders()
      .set('Content-Type', 'application/json')
      .set('Authorization', `Bearer ${localStorage.getItem('accessToken')}`);
    return this.http.put<Resource>(
      `${this.baseUrl}/${id}`,
      JSON.stringify(resourceData),
      {
        headers: headers,
      }
    );
  }

  deleteResource(id: number): Observable<any> {
    let headers = new HttpHeaders().set(
      'Authorization',
      `Bearer ${localStorage.getItem('accessToken')}`
    );
    return this.http.delete(`${this.baseUrl}/${id}`, {
      headers: headers,
    });
  }
}

interface GetResources {
  _embedded: {
    resourceList: Resource[];
  };
}
