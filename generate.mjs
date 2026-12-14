import { writeFileSync } from "node:fs";

const names = Array.from({ length: 2048 }, (_, index) => `value${index}`);
const imports = names.map((name, index) => `import ${name} from "trace-fixture/${index}";`);

writeFileSync(
  "imports.generated.js",
  `${imports.join("\n")}\nexport const values = [${names.join(", ")}];\n`
);
