import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { Catalogue } from './catalogue/catalogue';
import { Contact } from './contact/contact';
import { PersonList } from './person-list/person-list';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'catalogue', component: Catalogue },
  { path: 'formulaire', component: Contact },
  { path: 'personnes', component: PersonList },
  { path: '**', redirectTo: '' },
];
