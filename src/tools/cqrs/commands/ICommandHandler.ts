import type { ICommand } from "./ICommand";
import type { CommandResult } from "../results/CommandResult";

export interface ICommandHandler<TCommand extends ICommand>
{
    execute(command : TCommand): CommandResult;
}