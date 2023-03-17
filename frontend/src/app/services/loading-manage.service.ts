import { Injectable, ComponentRef } from '@angular/core';
import { LoadingService } from '@cfw/service';
import { LoadingComponent } from '@cfw/ui';
import { environment } from "environments/environment";

@Injectable()
export class LoadingManageService {

    isLoading:boolean = false

    private loading :ComponentRef<LoadingComponent>

    constructor(
        private loadingService:LoadingService
    ) { }

    public showLoading(){
        if(!this.isLoading){
            this.isLoading = !this.isLoading
            this.loading = this.loadingService.show()
        }
    }

    public hideLoading(){
        if(this.isLoading){
            this.isLoading = !this.isLoading
            this.loading.destroy()
        }
    }















}
