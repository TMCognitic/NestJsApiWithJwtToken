export class QueryResult<TResult>
{
    isSuccess: boolean;
    get isFailure() : boolean 
    {
        return !this.isSuccess;
    }
    error: string | null;
    data?: TResult | undefined;

    static success(data : any) : QueryResult<any> 
    {
        return new QueryResult(true, data);         
    }

    static failure(error : string) : QueryResult<any>  
    {
        if(!error)
        {
            throw new Error("error can't be empty!");
        }
        
        return new QueryResult(false, undefined, error);         
    }    

    private constructor(isSuccess:boolean, data?:TResult, error?:string) {
        this.isSuccess = isSuccess;
        this.error = error ? error : null;
        this.data = data;
    }
}