import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { AboutComponent } from './about/about';
import { ServicesComponent } from './services/services';
import { BlogComponent } from './blog/blog';
import { ContactComponent } from './contact/contact';
import { BlogDetailComponent } from './blog-detail-component/blog-detail-component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'about',
    component: AboutComponent
  },
  {
    path: 'services',
    component: ServicesComponent
  },
  {
    path: 'blog',
    component: BlogComponent
  },

  // Dynamic blog route (disable prerender)
  {
    path: 'blog/:id',
    component: BlogDetailComponent,
    data: {
      renderMode: 'client'
    }
  },

  {
    path: 'contact',
    component: ContactComponent
  },

  // fallback route
  {
    path: '**',
    redirectTo: ''
  }
];
