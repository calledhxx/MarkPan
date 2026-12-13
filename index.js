const fs = require('fs');
const ohm = require('ohm-js');

const MarkPanOhm = fs.readFileSync("MarkPan.ohm", "utf-8")
const grammar = ohm.grammar(MarkPanOhm)

const content = fs.readFileSync("MarkPan.mp", "utf-8")
    .replaceAll("\r\n", "\n")

const match = grammar.match(content)
