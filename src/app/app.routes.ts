import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { Doctors } from './components/doctors/doctors';
import { Patients } from './components/patients/patients';
import { Appointments} from './components/appointments/appointments';
import { Departments } from './components/departments/departments';

export const routes: Routes = [
  { path: '', component: Dashboard},
  { path: 'dashboard', component: Dashboard },
  { path: 'doctors', component: Doctors },
  { path: 'patients', component: Patients },
  { path: 'appointments', component: Appointments },
  { path: 'departments', component: Departments }
];