const {test, expect, request} = require('@playwright/test');
const loginPayLoad = {userEmail: "shankariprabu111126@gmail.com", userPassword: "I4prabu*123#"};
const orderPayLoad = {orders: [{country: "India", productOrderedId: "6960ea76c941646b7a8b3dd5"}]};
let token;
let orderId;
test.beforeAll(async () => {
  console.log('Before all tests');
  const apiContext = await request.newContext();
  //'https://rahulshettyacademy.com/client/#/auth/login', => This is the client app URL, we are not using this URL for API testing, we are using the API endpoint directly.
  const apiResponse= await apiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login',
    {
    data: loginPayLoad
  });

  expect(apiResponse.ok()).toBeTruthy();
  const apiResponseJson = await apiResponse.json();
    console.log('API Response:', apiResponseJson);
  token = apiResponseJson.token;
//https://rahulshettyacademy.com/api/ecom/order/create-order
  const orderResponse = await apiContext.post('https://rahulshettyacademy.com/api/ecom/order/create-order',
    {
      data: orderPayLoad,
      headers: {
        'Authorization': token,
        'Content-Type': 'application/json'
      }
    }
  );
  const orderResponseJson = await orderResponse.json();
  console.log('Order Response:', orderResponseJson);
  orderId = orderResponseJson.orders[0];
  console.log('Order ID:', orderId);
});

test('Client App Login', async ({ page }) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, token);
});

