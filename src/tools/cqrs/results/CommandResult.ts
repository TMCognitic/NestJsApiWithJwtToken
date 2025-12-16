export class CommandResult
{
    static success() : CommandResult 
    {
        return new CommandResult(true);         
    }

    static failure(error : string) : CommandResult 
    {
        if(!error)
        {
            throw new Error("error can't be empty!");
        }
        
        return new CommandResult(false, error);         
    }

    isSuccess: boolean;
    get isFailure() : boolean 
    {
        return !this.isSuccess;
    }
    error: string | null; 

    private constructor(isSuccess:boolean, error?:string) {
        this.isSuccess = isSuccess;
        this.error = error ? error : null;
    }
}

