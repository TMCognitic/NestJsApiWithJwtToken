import type { IQuery } from "./IQuery";
import type { QueryResult } from "../results/QueryResult";

export interface IQueryHandler<TQuery extends IQuery<TResult>, TResult>
{
    execute(query : TQuery): QueryResult<TResult>;
}