import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from '../models/post';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private apiUrl='https://jsonplaceholder.typicode.com/posts';
  constructor(private http:HttpClient){}

  getPost(){
    return this.http.get<Post[]>(this.apiUrl);
  }
}
