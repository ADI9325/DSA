class Stack1 {
    private items: number[];
    constructor(){
        this.items=[];
    }

    push(value:number):void{
        this.items.push(value);
    }

    printStack1():void{
        console.log(this.items);
    }
}

const Stack= new Stack1();
Stack.push(10);
Stack.push(20);
Stack.push(30);
Stack.printStack1();