import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User } from '@libs/interfaces/src/user.interface';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser$: Observable<User | null>;

  constructor(private http: HttpClient) {
    this.currentUserSubject = new BehaviorSubject<User | null>(null);
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  login(email: string, password: string): Observable<User> {
    return this.http.post<User>('/api/auth/login', { email, password }).pipe(
      map(user => {
        localStorage.setItem('token', user.token);
        this.currentUserSubject.next(user);
        return user;
      }),
      catchError(this.handleError)
    );
  }

  register(email: string, password: string): Observable<User> {
    return this.http.post<User>('/api/auth/register', { email, password }).pipe(
      map(user => {
        localStorage.setItem('token', user.token);
        this.currentUserSubject.next(user);
        return user;
      }),
      catchError(this.handleError)
    );
  }

  refreshToken(): Observable<{ accessToken: string }> {
    const refreshToken = localStorage.getItem('refreshToken');
    return this.http.post<{ accessToken: string }>('/api/auth/refresh', { refreshToken }).pipe(
      map(response => {
        localStorage.setItem('token', response.accessToken);
        return response;
      }),
      catchError(this.handleError)
    );
  }

  logout(): void {
    const refreshToken = localStorage.getItem('refreshToken');
    this.http.post('/api/auth/logout', { refreshToken }).subscribe(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      this.currentUserSubject.next(null);
    });
  }

  getCurrentUser(): Observable<User> {
    return this.http.get<User>('/api/auth/me').pipe(
      map(user => {
        this.currentUserSubject.next(user);
        return user;
      }),
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    return throwError(errorMessage);
  }
}
