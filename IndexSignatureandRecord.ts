interface Headers {
    [headername : string] : string;
}
const api_request_header: Headers = {
     'Content-Type': 'application/json',
    'Authorization': 'Bearer abc123',
    'Accept': '*/*'
}
/*
const variableName: Record<KeyType, ValueType> = {
    // object data
};
*/
console.log(api_request_header);
type UserRole = 'admin' | 'buyer'|'seller';

interface UserCredentials {
    username: string;
    password: string;
}
const users : Record<UserRole,UserCredentials>={
     admin: {
        username: 'admin_user',
        password: 'admin123'
    },
    buyer: {
        username: 'buyer_user',
        password: 'buyer123'
    },
    seller:{
        username: 'seller_user',
        password: 'seller123'
    }
}
console.log(users.admin);

