import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  signIn(username: any, password: any): Observable<any> {
    let headers = new HttpHeaders()
      .set('Content-Type', 'application/json')
      .set('Access-Control-Request-Method', 'POST');
    return this.http.post(
      `${this.baseUrl}/token`,
      JSON.stringify({ username: username, password: password }),
      {
        headers: headers,
      }
    );
  }

  signUp(username: any, password: any): Observable<any> {
    let headers = new HttpHeaders()
      .set('Content-Type', 'application/json')
      .set('Access-Control-Request-Method', 'POST');
    return this.http.post(
      `${this.baseUrl}/register`,
      JSON.stringify({ username: username, password: password }),
      {
        headers: headers,
      }
    );
  }
}
