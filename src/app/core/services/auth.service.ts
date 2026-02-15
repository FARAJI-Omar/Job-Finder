import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/User';
import { UserDTO } from '../dto/user.dto';
import { env } from '../../../env';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router);
    
    private readonly apiUrl = `${env.jsonServerUrl}/users`;
    private readonly STORAGE_KEY = 'currentUser';
    
    private currentUserSubject = new BehaviorSubject<UserDTO | null>(this.loadFromStorage());
    currentUser$ = this.currentUserSubject.asObservable();
    isLoggedIn$ = this.currentUser$.pipe(map(user => !!user));
    
    get currentUser(): UserDTO | null {
      return this.currentUserSubject.getValue();
    }
    
    getUserId(): string | undefined {
      return this.currentUser?.id;
    }
    
    login(email: string, password: string): Observable<UserDTO | null> {
      return this.http.get<User[]>(this.apiUrl, { params: { email } }).pipe(
        map(users => {
          const found = users.find(u => u.password === password);
          if (!found) {
            console.log('user not found for: ', { email });
            return null;
          }
          const dto = this.toDTO(found);
          this.setUser(dto);
          return dto;
        })
      );
    }
    
    register(user: User): Observable<UserDTO> {
      return this.http.post<User>(this.apiUrl, user).pipe(
        map(created => {
          const dto = this.toDTO(created);
          this.setUser(dto);
          return dto;
        })
      );
    }
    
    updateUser(userId: string, updates: Partial<User>): Observable<UserDTO> {
      return this.http.patch<User>(`${this.apiUrl}/${userId}`, updates).pipe(
        map(updated => {
          const dto = this.toDTO(updated);
          this.setUser(dto);
          return dto;
        })
      );
    }
    
    deleteAccount(userId: string, password: string): Observable<boolean> {
      return this.http.get<User[]>(this.apiUrl, { params: { id: userId, password } }).pipe(
        map(users => {
          if (users.length > 0) {
            this.http.delete(`${this.apiUrl}/${userId}`).subscribe(() => {
              this.logout();
            });
            return true;
          }
          return false;
        })
      );
    }
    
    checkEmailExists(email: string): Observable<boolean> {
      return this.http.get<User[]>(this.apiUrl, { params: { email } }).pipe(
        map(users => users.length > 0)
      );
    }
    
    logout(): void {
      localStorage.removeItem(this.STORAGE_KEY);
      this.currentUserSubject.next(null);
      this.router.navigate(['/login']);
    }
    
    private setUser(dto: UserDTO): void {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(dto));
      this.currentUserSubject.next(dto);
    }
    
    private loadFromStorage(): UserDTO | null {
      try {
        const raw = localStorage.getItem(this.STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    }
    
    private toDTO(user: User): UserDTO {
      const { password, ...dto } = user;
      return dto;
    }
}
