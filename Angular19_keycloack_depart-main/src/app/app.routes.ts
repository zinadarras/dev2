import { Routes } from '@angular/router';
import { voituresComponent} from './voitures/voitures.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { canActivateAuthRole } from './guards/auth-role.guard';
import { ForbiddenComponent } from './forbidden/forbidden.component';

export const routes: Routes = [

    { path: 'forbidden', component: ForbiddenComponent },
    { path: 'profile', component: UserProfileComponent },
    {path: "voitures", component : voituresComponent , canActivate: [canActivateAuthRole], data: { role: 'ADMIN' }}

];
