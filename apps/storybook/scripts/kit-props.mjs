// Reads a kit part's props from its .d.ts with the TypeScript compiler, for the Storybook Playground:
// each prop's name, whether it is required, its doc comment, and what kind of control it deserves.
// Nothing here guesses with a regex: the d.ts is parsed and its types are resolved by the checker.
//
// Kinds: select (a union of literals), boolean, number, text, object (an array or record, edited as
// JSON), callback (logged as an action, never a control) and node (children, icons: composed in
// code, not controlled). `style` and `className` are kinds of their own so they can be left out.

import ts from 'typescript';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const flat = (s) => s.replace(/\s+/g, ' ').trim();

/** One program over every part's .d.ts, so each file is parsed once and the checker is shared. */
export function openProgram(files) {
  const program = ts.createProgram(files, {
    noEmit: true,
    strict: true,
    skipLibCheck: true,
    jsx: ts.JsxEmit.Preserve,
    target: ts.ScriptTarget.ES2022,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    module: ts.ModuleKind.ESNext,
  });
  return { program, checker: program.getTypeChecker() };
}

function kindOf(checker, symbol, decl) {
  const written = decl.type ? flat(decl.type.getText()) : '';
  const name = symbol.getName();
  // Only a prop that is itself a node: Array<{ value: React.ReactNode }> is data holding nodes.
  if (name === 'children' || /^(React\.)?(ReactNode|ReactElement|JSX\.Element)(\s*\|\s*(null|undefined|false))*$/.test(written)) return { kind: 'node', written };
  if (name === 'style' || /CSSProperties/.test(written)) return { kind: 'style', written };
  if (name === 'className') return { kind: 'className', written };

  const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(symbol, decl));
  const members = type.isUnion() ? type.types : [type];
  const isFn = (t) => t.getCallSignatures().length > 0;
  if (members.every(isFn)) return { kind: 'callback', written };

  if (type.flags & ts.TypeFlags.Boolean || members.every((t) => t.flags & ts.TypeFlags.BooleanLiteral)) {
    return { kind: 'boolean', written };
  }
  const literals = members.filter((t) => t.isStringLiteral() || t.isNumberLiteral());
  const bare = members.filter((t) => !t.isStringLiteral() && !t.isNumberLiteral());
  if (literals.length && !bare.length) {
    return { kind: 'select', options: literals.map((t) => t.value), written };
  }
  const hasString = members.some((t) => t.flags & ts.TypeFlags.String);
  const hasNumber = members.some((t) => t.flags & ts.TypeFlags.Number);
  if (members.every((t) => t.flags & ts.TypeFlags.String || t.isStringLiteral())) return { kind: 'text', written };
  if (members.every((t) => t.flags & ts.TypeFlags.Number || t.isNumberLiteral())) return { kind: 'number', written };
  // string | number and similar: typed as text, parsed back where the part would have read a number.
  if (hasString && !members.some((t) => t.flags & ts.TypeFlags.Object)) return { kind: 'text', written };
  if (hasNumber && members.every((t) => t.flags & (ts.TypeFlags.Number | ts.TypeFlags.Undefined))) return { kind: 'number', written };
  return { kind: 'object', written, array: /Array<|\[\]/.test(written) };
}

/**
 * The part's props, or null when its .d.ts is missing or declares nothing to read.
 * `main` is the declared function named after the part (else the first one declared).
 */
export function readProps({ program, checker }, dtsPath, name) {
  if (!existsSync(dtsPath)) return null;
  const sf = program.getSourceFile(dtsPath);
  if (!sf) return null;
  const fns = sf.statements.filter(ts.isFunctionDeclaration);
  const main = fns.find((f) => f.name?.text === name) ?? fns[0];
  const param = main?.parameters[0];
  if (!param) return { props: [], doc: '', exports: fns.map((f) => f.name?.text) };

  const type = checker.getTypeAtLocation(param);
  const props = [];
  for (const symbol of checker.getPropertiesOfType(type)) {
    const decl = symbol.declarations?.[0];
    if (!decl || !ts.isPropertySignature(decl)) continue;
    const info = kindOf(checker, symbol, decl);
    props.push({
      name: symbol.getName(),
      required: !decl.questionToken,
      doc: ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim(),
      ...info,
    });
  }
  return { props, exports: fns.map((f) => f.name?.text), file: join(dtsPath) };
}
