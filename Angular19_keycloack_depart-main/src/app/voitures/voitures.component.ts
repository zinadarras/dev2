import { Component, OnInit } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { voitureService } from '../services/voiture.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-voitures',
  imports: [CommonModule],
  templateUrl: './voitures.component.html',
  styleUrl: './voitures.component.css'
})
export class voituresComponent implements OnInit {

     voitures! : Voiture[]; //un tableau de voiture
     
     constructor(private voitureService: voitureService ) {
      
      }
   

      ngOnInit(): void {

        this.chargervoitures();
      }
    
      chargervoitures(){
        this.voitureService.listevoiture().subscribe(voits => {
          console.log(voits);
          this.voitures = voits;
          });
      }
   

 
  

}
