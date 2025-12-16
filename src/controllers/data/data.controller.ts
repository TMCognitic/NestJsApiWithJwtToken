import { Controller, Get } from '@nestjs/common';

@Controller('data')
export class DataController 
{
    @Get()
    getValues() : string[]
    {
        return [ 'value1', 'value2', 'value3' ];
    } 
}
