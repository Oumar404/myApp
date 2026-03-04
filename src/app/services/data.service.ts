import { Injectable } from '@angular/core';
import { collection, collectionData, Firestore, addDoc, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Personne } from './personne.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor(private firestore: Firestore) { }

  getPersonnes(): Observable<Personne[]> {
    const ref = collection(this.firestore, 'personnes');
    return collectionData(ref, { idField: 'id' }) as Observable<Personne[]>;
  }

  addPersonne(personne: Personne) {
    const ref = collection(this.firestore, 'personnes');
    return addDoc(ref, personne);
  }

  deletePersonne(id: string) {
    const docRef = doc(this.firestore, 'personnes', id);
    return deleteDoc(docRef);
  }
}
