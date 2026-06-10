import { Mailer } from './Mailer';
import { UserService } from './UserService';

class UserBloc {
    constructor(
        private userService: UserService,
        private mailer: Mailer
    ) {}

    loadUser(id: number) {
        this.userService.loadUser(id);
    }

    notifyUsers() {
        this.mailer.sendEmail();
    }
}

const userBloc = new UserBloc(new UserService(), new Mailer());
userBloc.loadUser(10);
userBloc.notifyUsers();

