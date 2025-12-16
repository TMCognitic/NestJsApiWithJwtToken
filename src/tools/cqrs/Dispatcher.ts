import { CommandResult } from "./results/CommandResult";
import { QueryResult } from "./results/QueryResult";
import { ICommand } from "./commands/ICommand";
import { ICommandHandler } from "./commands/ICommandHandler";
import { IQuery } from "./queries/IQuery";
import { IQueryHandler } from "./queries/IQueryHandler";
import { Injectable } from "@nestjs/common";

@Injectable()
export class Dispatcher
{
    private commandHandlers: Map<string, ICommandHandler<any>> = new Map();
    private queryHandlers: Map<string, IQueryHandler<any, any>> = new Map();

    registerCommand<TCommandHandler extends ICommandHandler<any>>(type: string, handler: TCommandHandler)
    {
        this.commandHandlers.set(type, handler);
    }

    registerQuery<TQueryHandler extends IQueryHandler<any, any>>(type: string, handler: TQueryHandler)
    {
        this.queryHandlers.set(type, handler);
    }


    dispatchCommand<TCommand extends ICommand>(command:TCommand) : CommandResult
    {
        const handler = this.commandHandlers.get(command.type);
        if(!handler) 
            throw new Error(`No handler for command type : ${command.type}`);
        return handler.execute(command);
    }

    dispatchQuery<TQuery extends IQuery<TResult>, TResult>(query:TQuery) : QueryResult<TResult>
    {
        const handler = this.queryHandlers.get(query.type);
        if(!handler) 
            throw new Error(`No handler for command type : ${query.type}`);
        return handler.execute(query);
    }
}