import { Controller, Post } from '@nestjs/common';
import { LoginQuery, LoginQueryHandler } from 'src/domain/queries/LoginQuery';
import { Dispatcher } from 'src/tools/cqrs/Dispatcher';
import { QueryResult } from 'src/tools/cqrs/results/QueryResult';


@Controller('auth')
export class AuthController {
    constructor(private dispatcher: Dispatcher)
    {
        dispatcher.registerQuery('LoginQuery', new LoginQueryHandler());
    }
    
    @Post('login')
    login()
    {
        const result: QueryResult<string> = this.dispatcher.dispatchQuery(new LoginQuery('t@t.be', 'tes1234='));
        return result;
    }
}
