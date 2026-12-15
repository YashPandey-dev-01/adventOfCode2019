const addInstruction = (machine) => {
  const { memory } = machine;
  let { pointer } = machine;

  memory[memory[pointer + 3]] = memory[memory[pointer + 1]] + memory[memory[pointer + 2]];
  pointer = pointer + 4;

  return { memory, pointer }
};

const multiplyInstruction = (machine) => {
  const { memory } = machine;
  let { pointer } = machine;

  memory[memory[pointer + 3]] = memory[memory[pointer + 1]] * memory[memory[pointer + 2]];
  pointer = pointer + 4;

  return { memory, pointer }
};

const updatePointer = (pointer) => pointer + 4;

const computer = (intcodeProgram) => {
  let machine = {
    memory: [...intcodeProgram],
    pointer: 0
  };

  while (true) {
    const opcode = machine.memory[machine.pointer];

    switch (opcode) {
      case 99:
        return machine.memory;
      case 1:
        machine = addInstruction(machine);
        break;
      case 2:
        machine = multiplyInstruction(machine)
        break;
    }
  }
};

const intcodeProgram = [
  1, 0, 0, 3, 1, 1, 2, 3, 1, 3, 4, 3, 1, 5, 0, 3, 2, 13, 1, 19, 1, 10, 19, 23,
  1, 23, 9, 27, 1, 5, 27, 31, 2, 31, 13, 35, 1, 35, 5, 39, 1, 39, 5, 43, 2, 13,
  43, 47, 2, 47, 10, 51, 1, 51, 6, 55, 2, 55, 9, 59, 1, 59, 5, 63, 1, 63, 13,
  67, 2, 67, 6, 71, 1, 71, 5, 75, 1, 75, 5, 79, 1, 79, 9, 83, 1, 10, 83, 87, 1,
  87, 10, 91, 1, 91, 9, 95, 1, 10, 95, 99, 1, 10, 99, 103, 2, 103, 10, 107, 1,
  107, 9, 111, 2, 6, 111, 115, 1, 5, 115, 119, 2, 119, 13, 123, 1, 6, 123, 127,
  2, 9, 127, 131, 1, 131, 5, 135, 1, 135, 13, 139, 1, 139, 10, 143, 1, 2, 143,
  147, 1, 147, 10, 0, 99, 2, 0, 14, 0,
];

intcodeProgram[1] = 12;
intcodeProgram[2] = 2;

console.log(computer(intcodeProgram));

module.exports = {
  computer
}