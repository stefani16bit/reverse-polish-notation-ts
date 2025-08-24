export class Stack<T> {
	private items: T[] = [];
    private top: number = -1;

	push(item: T): void {
		this.top +=1;
        this.items[this.top] = item;
	}

	pop(): T | undefined {
	    if (this.top < 0) 
            return undefined;

        const item = this.items[this.top];
        this.top -= 1;

        return item;
	}

	peek(): T | undefined {
		return this.items[this.items.length - 1];
	}

	size(): number {
		return this.items.length;
	}
}
