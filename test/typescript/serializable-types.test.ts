import { join, normalize, resolve } from "path"
import ts from "typescript"

it("type-checks serializable property decorators and limits parameter decorators to aliased constructors", () => {
    const valid = join(__dirname, "fixtures/serializable-valid.ts")
    const invalid = join(__dirname, "fixtures/serializable-invalid.ts")
    const program = ts.createProgram([valid, invalid], {
        strict: true,
        noEmit: true,
        experimentalDecorators: true,
        target: ts.ScriptTarget.ESNext,
        module: ts.ModuleKind.CommonJS,
        types: [],
        paths: { serializr: [resolve(__dirname, "../../src/serializr.ts")] },
    })

    // Inspect diagnostics without loading or executing either fixture.
    const errors = ts.getPreEmitDiagnostics(program).map(({ file, start, length, code }) => ({
        code,
        file: file && normalize(file.fileName),
        expression:
            file && start !== undefined && length !== undefined
                ? file.text.slice(start, start + length)
                : undefined,
    }))

    expect(errors).toEqual([
        { code: 1239, file: invalid, expression: "serializable(primitive())" },
        { code: 1239, file: invalid, expression: "serializable(true)" },
        { code: 1239, file: invalid, expression: 'serializable(alias("argument"))' },
        { code: 2345, file: invalid, expression: "undefined" },
    ])
})
