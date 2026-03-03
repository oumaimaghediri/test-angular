import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Jardin_oumaima {
  id: string;
  adresse: string;       // min 5 caractères
  surface: number;       // min 50
  dateEntretien: Date;
  statut: boolean;
}

@Injectable({ providedIn: 'root' })
export class JardinoumaimaService {

  private apiUrl = 'http://localhost:3000/jardins';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Jardin_oumaima[]> {
    return this.http.get<Jardin_oumaima[]>(this.apiUrl);
  }

  getById(id: string): Observable<Jardin_oumaima> {
    return this.http.get<Jardin_oumaima>(`${this.apiUrl}/${id}`);
  }

  add(jardin: Jardin_oumaima): Observable<Jardin_oumaima> {
    return this.http.post<Jardin_oumaima>(this.apiUrl, jardin);
  }

  update(id: string, jardin: Jardin_oumaima): Observable<Jardin_oumaima> {
    return this.http.put<Jardin_oumaima>(`${this.apiUrl}/${id}`, jardin);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
