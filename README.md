RPN is a way of writing mathematical expressions without parentheses and without implicit order of precedence.

Normal example (infix): 3 + 4 * 2

In RPN (postfix): 3 4 2 * +

Every operator needs two operands. Two operators need three operands, three need four, and so on. The stack algorithm will only work when: There are at least two numbers on the stack whenever an operator is read.

The advantage is that it's very easy for the machine to calculate, because it simply reads from left to right and uses a stack.
An example where this is used is in some calculators, as it eliminates the need for parentheses and reduces steps when calculating.