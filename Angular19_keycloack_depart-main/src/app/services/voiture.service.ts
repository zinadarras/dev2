import { Injectable } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';


const httpOptions = {
headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};


@Injectable({
  providedIn: 'root'
})
export class voitureService {
  apiURL: string = 'http://localhost:8080/voitures/api/all';


  voitures! : Voiture[]; //un tableau de voitures
 

  constructor(private http : HttpClient) { 
    
  }

  listevoiture(): Observable<Voiture[]>{
    return this.http.get<Voiture[]>(this.apiURL);
    }

  

     
       
}