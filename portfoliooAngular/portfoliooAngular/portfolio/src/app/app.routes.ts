import { Routes } from '@angular/router';

// Frontend
import { Frontend } from './frontend/frontend';

import { Home } from './frontend/home/home';
import { About } from './frontend/about/about';
import { Services } from './frontend/services/services';
import { Skills } from './frontend/skills/skills';
import { Project } from './frontend/project/project';
import { Certification } from './frontend/certification/certification';
import { Contact } from './frontend/contact/contact';

// Dashboard
import { Dashboard } from './dashboard/dashboard';

import { Home as DashboardHome } from './dashboard/home/home';
import { About as DashboardAbout } from './dashboard/about/about';
import { Services as DashboardServices } from './dashboard/services/services';
import { Skills as DashboardSkills } from './dashboard/skills/skills';
import { Project as DashboardProject } from './dashboard/project/project';
import { Certification as DashboardCertification } from './dashboard/certification/certification';
import { Contact as DashboardContact } from './dashboard/contact/contact';

// Shared
import { NotFound } from './shared/not-found/not-found';

export const routes: Routes = [

  // Frontend
  {
    path: '',
    component: Frontend,
    children: [

      { path: '', redirectTo: 'home', pathMatch: 'full' },

      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'services', component: Services },
      { path: 'skills', component: Skills },
      { path: 'project', component: Project },
      { path: 'certification', component: Certification },
      { path: 'contact', component: Contact }

    ]
  },

  // Dashboard
  {
    path: 'dashboard',
    component: Dashboard,
    children: [

      { path: '', redirectTo: 'home', pathMatch: 'full' },

      { path: 'home', component: DashboardHome },
      { path: 'about', component: DashboardAbout },
      { path: 'services', component: DashboardServices },
      { path: 'skills', component: DashboardSkills },
      { path: 'project', component: DashboardProject },
      { path: 'certification', component: DashboardCertification },
      { path: 'contact', component: DashboardContact }

    ]
  },

  // Not Found
  {
    path: '**',
    component: NotFound
  }

];

