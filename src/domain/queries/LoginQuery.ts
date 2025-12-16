import { IQuery } from "src/tools/cqrs/queries/IQuery";
import { IQueryHandler } from "src/tools/cqrs/queries/IQueryHandler";
import { QueryResult } from "src/tools/cqrs/results/QueryResult";

export class LoginQuery implements IQuery<string>
{
    type: string = 'LoginQuery';

    constructor(public email: string, public passwd: string)
    {
    }
}

export class LoginQueryHandler implements IQueryHandler<LoginQuery, string>
{
    type: string = 'LoginQuery';

    constructor()
    {
    }
    
    execute(query: LoginQuery) : QueryResult<string> {
        return QueryResult.success("Welcome")
    }
}