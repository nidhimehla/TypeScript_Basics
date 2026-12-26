class BaseTest{
    run():void{
        console.log("Running base Test");
    }
}
class LoginTest extends BaseTest{
    override run(): void {
        super.run();
        console.log("Running Login Test");
       }
}
const login = new LoginTest();
login.run();