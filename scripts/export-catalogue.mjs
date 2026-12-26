// Print the same assembled rows used by the student interface, or write them to a new file.
import {writeFile} from "node:fs/promises";
import {catalogueRows} from "../src/course-library.js";
const data = JSON.stringify(catalogueRows);
if (process.argv[2]) await writeFile(process.argv[2],data,{flag:"wx"});
else process.stdout.write(data + "\n");
