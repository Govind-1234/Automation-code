import{Locator, Page} from '@playwright/test';


export class GmailLogin {
    
    readonly page : Page;
    readonly username : Locator;

    
    constructor(page : Page) {
        this.page = page;
        this.username = page.getByLabel('Email or phone');

        
    }

    async navigateToLoginPage() {
        await this.page.goto('https://www.gmail.com');
    }

    async login(username : string) {
        await this.username.fill(username);

    

    }

}

