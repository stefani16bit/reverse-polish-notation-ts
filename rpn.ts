import { Stack } from './stack';

class RPN {
	private stack: Stack<number>;
	private tokens: (number | string)[];

	constructor(stack: Stack<number>, tokens: (number | string)[]) {
		this.stack = stack;
		this.tokens = tokens;
	}

	public reversePolishNotation() {
		for (let i = 0; i < this.tokens.length; i++) {
			if (typeof this.tokens[i] === "number") {
				this.stack.push(this.tokens[i] as number);
			} else {
				if (this.stack.size() < 2 && typeof this.tokens[i] != "number") {
					return "invalid expression";
				}
				const operator = this.tokens[i];
				const b = this.stack.pop()!;
				const a = this.stack.pop()!;

				let result: number;

				if (operator === "+") {
					result = a + b;
				} else if (operator === "*") {
					result = a * b;
				} else if (operator === "/") {
					result = a / b;
				} else if (operator === "-") {
					result = a - b;
				} else {
					return "invalid operator";
				}

				this.stack.push(result);
			}
		}

		if (this.stack.size() !== 1) {
        return "invalid expression";
    }

		return this.stack.pop();
	}
}

const stack = new Stack<number>();
const tokens = [1, 2, '*'];
const rpn = new RPN(stack, tokens);
console.log(rpn.reversePolishNotation());