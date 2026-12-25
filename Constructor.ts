class LoginPage{
    #url : string; //private property or variable of a class with #
    name : string; //public property or variable of a class
    h_no? : number; //Optional variable
    constructor (url : string,name : string){
        this.#url = url;
        this.name = name;

    }
    open(): void {
        console.log(`Navigating to ${this.#url} for user with name ${this.name}`);
    }
}
const loginPage = new LoginPage("https://www.google.com/login","Nidhi")
loginPage.open();