class ListNode {
  value: number;
  next: ListNode | null;

  constructor(value: number) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  head: ListNode | null;
  size: number;

  constructor() {
    this.head = null;
    this.size = 0;
  }

  append(value: number): void {
    const newNode = new ListNode(value);

    if (!this.head) {
      this.head = newNode;
    } else {
      let current = this.head;

      while (current.next) {
        current = current.next;
      }

      current.next = newNode;
    }

    this.size++;
  }

  prepend(value:number):void{
    const newNode = new ListNode(value);
    if(!this.head){
        this.head = newNode
    }else{
        newNode.next = this.head;
        this.head = newNode;
    }

  }

  printList(): void {
    let current = this.head;
    let result = "";

    while (current) {
      result += current.value + " -> ";
      current = current.next;
    }

    console.log(result + "null");
  }
}

// ===== Usage =====
const list = new LinkedList();
list.append(10);
list.append(20);
list.append(30);
list.prepend(5);
list.printList();
