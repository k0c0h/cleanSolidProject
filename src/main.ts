import './solid/SubscriptionBloc';
import './solid/UserService';
console.log('Hola Mundo');
const subscriptionBloc = new SubscriptionBloc();
const userService  = new UserService();
subscriptionBloc.onAddSubscription(1234);
userService.loadUser(10);
userService.saveUser({ id: 1, name: 'Kerlly' });
