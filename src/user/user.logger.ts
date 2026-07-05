import { Injectable } from "@nestjs/common";

@Injectable()
export class LoggerService{
    log(message:string){
        console.log("The message is"+message);
    }
}
