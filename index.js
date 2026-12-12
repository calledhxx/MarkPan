import {grammar} from "ohm-js"
import fs from "fs"

const MarkPanOhm = fs.readFileSync("MarkPan.ohm","utf-8")
const parser =  grammar(MarkPanOhm);

const content = fs.readFileSync("MarkPan.mp","utf-8").replaceAll("\r\n","\n");
const result = parser.match(content);

