import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
 
export class UserService {
  private http = inject(HttpClient);
 
  fetchTestFromBff(): Observable<string> {
    return this.http.get<string>('http://localhost:3000/api/getUsers' , {
      responseType: 'text' as 'json'
    });      
  }
}