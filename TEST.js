const getInstInputIdx = (insruction, pointer, parameterNum, memory) => {
  const modeIdx = -2 - parameterNum;
  const mode = Number(insruction.at(modeIdx)) || 0;

  if (mode) return pointer + parameterNum;
  return memory[pointer + parameterNum];
}

const addInstruction = (machine, insruction) => {
  const { memory, input } = machine;
  let { pointer } = machine;

  const input1Idx = getInstInputIdx(insruction, pointer, 1, memory);
  const input2Idx = getInstInputIdx(insruction, pointer, 2, memory);
  const input3Idx = getInstInputIdx(insruction, pointer, 3, memory);

  memory[input3Idx] = memory[input1Idx] + memory[input2Idx];
  pointer = pointer + 4;

  return ({ memory, pointer, input });
};

const multiplyInstruction = (machine, insruction) => {
  const { memory, input } = machine;
  let { pointer } = machine;

  const input1Idx = getInstInputIdx(insruction, pointer, 1, memory);
  const input2Idx = getInstInputIdx(insruction, pointer, 2, memory);
  const input3Idx = getInstInputIdx(insruction, pointer, 3, memory);

  memory[input3Idx] = memory[input1Idx] * memory[input2Idx];
  pointer = pointer + 4;

  return ({ memory, pointer, input });
};

const inputInstruction = (machine) => {
  const { memory, input } = machine;
  let { pointer } = machine;

  memory[memory[pointer + 1]] = input;
  pointer = pointer + 2;

  return { memory, pointer, input };
}

const outputInstruction = (machine, insruction) => {
  let { pointer } = machine;
  const { memory, input } = machine;
  const idx = getInstInputIdx(insruction, pointer, 1, memory);
  const output = memory[idx];

  pointer = pointer + 2;
  console.log(output);

  return { memory, pointer, input };
}

const JumpIfTrue = (machine, insruction) => {
  let { pointer } = machine;
  const { memory, input } = machine;
  const input1Idx = getInstInputIdx(insruction, pointer, 1, memory);
  const input2Idx = getInstInputIdx(insruction, pointer, 2, memory);

  if (memory[input1Idx] !== 0) {
    return { memory, pointer: memory[input2Idx], input };
  };

  return { memory, pointer: machine.pointer + 3, input };
}

const JumpIfFalse = (machine, insruction) => {
  let { pointer } = machine;
  const { memory, input } = machine;
  const input1Idx = getInstInputIdx(insruction, pointer, 1, memory);
  const input2Idx = getInstInputIdx(insruction, pointer, 2, memory);

  if (memory[input1Idx] === 0) {
    return { memory, pointer: memory[input2Idx], input };
  };

  return { memory, pointer: machine.pointer + 3, input };
}

const lessThanInstruction = (machine, insruction) => {
  let { pointer } = machine;
  const { memory, input } = machine;

  const input1Idx = getInstInputIdx(insruction, pointer, 1, memory);
  const input2Idx = getInstInputIdx(insruction, pointer, 2, memory);
  const input3Idx = getInstInputIdx(insruction, pointer, 3, memory);

  if (memory[input1Idx] < memory[input2Idx]) {
    memory[input3Idx] = 1;
  } else {
    memory[input3Idx] = 0;
  }

  pointer = pointer + 4;
  return { memory, pointer, input };
}

const equalsInstruction = (machine, insruction) => {
  let { pointer } = machine;
  const { memory, input } = machine;

  const input1Idx = getInstInputIdx(insruction, pointer, 1, memory);
  const input2Idx = getInstInputIdx(insruction, pointer, 2, memory);
  const input3Idx = getInstInputIdx(insruction, pointer, 3, memory);

  if (memory[input1Idx] === memory[input2Idx]) {
    memory[input3Idx] = 1;
  } else {
    memory[input3Idx] = 0;
  }

  pointer = pointer + 4;
  return { memory, pointer, input };
}

const computer = (intcodeProgram) => {
  const operations = {
    1: addInstruction,
    2: multiplyInstruction,
    3: inputInstruction,
    4: outputInstruction,
    5: JumpIfTrue,
    6: JumpIfFalse,
    7: lessThanInstruction,
    8: equalsInstruction,
  }

  let machine = {
    memory: [...intcodeProgram],
    pointer: 0,
    input: 5
  };

  while (true) {
    const insruction = String(machine.memory[machine.pointer]);
    const opcode = Number(insruction.slice(-2));

    if (opcode === 99) return machine.memory;

    const operationFunc = operations[opcode]
    machine = operationFunc(machine, insruction);
  }
};

const intcodeProgram = [3, 225, 1, 225, 6, 6, 1100, 1, 238, 225, 104, 0, 1101, 33, 37, 225, 101, 6, 218, 224, 1001, 224, -82, 224, 4, 224, 102, 8, 223, 223, 101, 7, 224, 224, 1, 223, 224, 223, 1102, 87, 62, 225, 1102, 75, 65, 224, 1001, 224, -4875, 224, 4, 224, 1002, 223, 8, 223, 1001, 224, 5, 224, 1, 224, 223, 223, 1102, 49, 27, 225, 1101, 6, 9, 225, 2, 69, 118, 224, 101, -300, 224, 224, 4, 224, 102, 8, 223, 223, 101, 6, 224, 224, 1, 224, 223, 223, 1101, 76, 37, 224, 1001, 224, -113, 224, 4, 224, 1002, 223, 8, 223, 101, 5, 224, 224, 1, 224, 223, 223, 1101, 47, 50, 225, 102, 43, 165, 224, 1001, 224, -473, 224, 4, 224, 102, 8, 223, 223, 1001, 224, 3, 224, 1, 224, 223, 223, 1002, 39, 86, 224, 101, -7482, 224, 224, 4, 224, 102, 8, 223, 223, 1001, 224, 6, 224, 1, 223, 224, 223, 1102, 11, 82, 225, 1, 213, 65, 224, 1001, 224, -102, 224, 4, 224, 1002, 223, 8, 223, 1001, 224, 6, 224, 1, 224, 223, 223, 1001, 14, 83, 224, 1001, 224, -120, 224, 4, 224, 1002, 223, 8, 223, 101, 1, 224, 224, 1, 223, 224, 223, 1102, 53, 39, 225, 1101, 65, 76, 225, 4, 223, 99, 0, 0, 0, 677, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1105, 0, 99999, 1105, 227, 247, 1105, 1, 99999, 1005, 227, 99999, 1005, 0, 256, 1105, 1, 99999, 1106, 227, 99999, 1106, 0, 265, 1105, 1, 99999, 1006, 0, 99999, 1006, 227, 274, 1105, 1, 99999, 1105, 1, 280, 1105, 1, 99999, 1, 225, 225, 225, 1101, 294, 0, 0, 105, 1, 0, 1105, 1, 99999, 1106, 0, 300, 1105, 1, 99999, 1, 225, 225, 225, 1101, 314, 0, 0, 106, 0, 0, 1105, 1, 99999, 1107, 677, 226, 224, 1002, 223, 2, 223, 1005, 224, 329, 101, 1, 223, 223, 8, 677, 226, 224, 102, 2, 223, 223, 1006, 224, 344, 1001, 223, 1, 223, 108, 677, 677, 224, 1002, 223, 2, 223, 1006, 224, 359, 1001, 223, 1, 223, 1108, 226, 677, 224, 102, 2, 223, 223, 1006, 224, 374, 1001, 223, 1, 223, 1008, 677, 226, 224, 102, 2, 223, 223, 1005, 224, 389, 101, 1, 223, 223, 7, 226, 677, 224, 102, 2, 223, 223, 1005, 224, 404, 1001, 223, 1, 223, 1007, 677, 677, 224, 1002, 223, 2, 223, 1006, 224, 419, 101, 1, 223, 223, 107, 677, 226, 224, 102, 2, 223, 223, 1006, 224, 434, 101, 1, 223, 223, 7, 677, 677, 224, 1002, 223, 2, 223, 1005, 224, 449, 101, 1, 223, 223, 108, 677, 226, 224, 1002, 223, 2, 223, 1006, 224, 464, 101, 1, 223, 223, 1008, 226, 226, 224, 1002, 223, 2, 223, 1006, 224, 479, 101, 1, 223, 223, 107, 677, 677, 224, 1002, 223, 2, 223, 1006, 224, 494, 1001, 223, 1, 223, 1108, 677, 226, 224, 102, 2, 223, 223, 1005, 224, 509, 101, 1, 223, 223, 1007, 226, 677, 224, 102, 2, 223, 223, 1005, 224, 524, 1001, 223, 1, 223, 1008, 677, 677, 224, 102, 2, 223, 223, 1005, 224, 539, 1001, 223, 1, 223, 1107, 677, 677, 224, 1002, 223, 2, 223, 1006, 224, 554, 1001, 223, 1, 223, 1007, 226, 226, 224, 1002, 223, 2, 223, 1005, 224, 569, 1001, 223, 1, 223, 7, 677, 226, 224, 1002, 223, 2, 223, 1006, 224, 584, 1001, 223, 1, 223, 108, 226, 226, 224, 102, 2, 223, 223, 1005, 224, 599, 1001, 223, 1, 223, 8, 677, 677, 224, 102, 2, 223, 223, 1005, 224, 614, 1001, 223, 1, 223, 1107, 226, 677, 224, 102, 2, 223, 223, 1005, 224, 629, 1001, 223, 1, 223, 8, 226, 677, 224, 102, 2, 223, 223, 1006, 224, 644, 1001, 223, 1, 223, 1108, 226, 226, 224, 1002, 223, 2, 223, 1006, 224, 659, 101, 1, 223, 223, 107, 226, 226, 224, 1002, 223, 2, 223, 1006, 224, 674, 1001, 223, 1, 223, 4, 223, 99, 226];

console.log(computer(intcodeProgram));