class LoginPage{
    public username : string = 'nmehla';
    private password : string = '12mehla';
    protected email : string ="test@test.com"

    open(url:string) {
        console.log(`Navigating to url ${url}`);
    }
    static display(input : string){
        console.log(`Navigating to new url ${input}`)
    }
    output(){
        console.log(`Printing username ${this.username}`)
        console.log(`Printing password ${this.password}`)
        console.log(`Printing password ${this.email}`)
    }
}
const loginPage = new LoginPage();
loginPage.open("www.google.com")
LoginPage.display('www.gmail.com');
loginPage.output();
console.log(loginPage.username);
//console.log(loginPage.password);Property 'password' is private and only accessible within class 'LoginPage'.
class DerivedClass extends LoginPage{
    
    display(){
        console.log(this.email);
    }
    }
const derivedClass = new DerivedClass();
derivedClass.display();
