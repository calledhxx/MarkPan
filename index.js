const fs = require("fs")
const ohm = require("ohm-js")
const { toAST } = require("ohm-js/extras")

const PenDinoOhm = fs.readFileSync("PenDino.ohm", "utf-8")
const grammar = ohm.grammar(PenDinoOhm)

const content = fs.readFileSync("PenDino.pdn", "utf-8")
    .replaceAll("\r\n", "\n")

const match = grammar.match(content)

if (match.failed()) {
    console.error(match.message)
    process.exit(1)
}

const semantics = grammar.createSemantics()

semantics.addOperation("toAST", {

})

const ast = semantics(match).toAST()

console.log(JSON.stringify(ast, null, 4))