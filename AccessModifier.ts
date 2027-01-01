class ApiClient {
public baseUrl: string; private token: string | null= null; protected retries = 2; readonly timeout: number; // public → accessible from anywhere (default)
// private → only inside this class
// protected → class + child classes
// readonly → cannot change after the constructor
constructor(baseUrl: string, timeout = 30_000) {
this.baseUrl = baseUrl;
this.timeout = timeout;
}
setToken(token: string): void {
this.token = token;
}
getHeaders(): Record<string, string> {
return this.token ? { Authorization: `Bearer ${this.token}` } : {};
}
}
const client = new ApiClient('https://restful-booker.herokuapp.com');
client.setToken('abc');
console.log(client.getHeaders()); 