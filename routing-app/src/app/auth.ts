import { Service, signal } from '@angular/core';

@Service()
export class Auth {

    isAdmin(){
        return signal(true)
    }
}
