"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");

function readJson(relativePath) {
    const absolutePath = path.join(root, relativePath);
    assert.ok(fs.existsSync(absolutePath), `Missing required file: ${relativePath}`);
    return JSON.parse(fs.readFileSync(absolutePath, "utf8"));
}

const manifest = readJson("package.json");
const grammar = readJson("syntaxes/suru.tmLanguage.json");
const snippets = readJson("snippets/suru.json");
const languageConfiguration = readJson("language-configuration.json");
const keywordSnapshot = readJson("scripts/suru-keywords-0.19.0.json");

assert.equal(manifest.name, "suru-vscode");
assert.equal(manifest.version, "0.1.0");
assert.equal(manifest.license, "MIT");
assert.equal(manifest.repository.url, "https://github.com/suru-language/suru-vscode.git");
assert.ok(manifest.engines && manifest.engines.vscode, "VS Code engine compatibility must be declared");

const language = manifest.contributes.languages.find(item => item.id === "suru");
assert.ok(language, "The SURU language must be registered");
assert.ok(language.extensions.includes(".suru"), "The .suru extension must be registered");
assert.equal(grammar.scopeName, "source.suru", "The grammar scope must match the manifest");

for (const resource of [
    language.configuration,
    manifest.contributes.grammars.find(item => item.language === "suru").path,
    manifest.contributes.snippets.find(item => item.language === "suru").path,
    manifest.main
]) {
    assert.ok(fs.existsSync(path.join(root, resource)), `Missing contributed resource: ${resource}`);
}

assert.ok(languageConfiguration.brackets.some(pair => pair[0] === "{" && pair[1] === "}"));
assert.ok(snippets["Hello, SURU"], "The hello snippet must be present");
assert.ok(snippets["Repeat each"], "The repeat-each snippet must be present");
assert.ok(snippets["Repeat each"].body.join("\\n").includes("repeat each"));

assert.equal(keywordSnapshot.compilerVersion, "0.19.0");
assert.ok(Array.isArray(keywordSnapshot.keywords), "Compiler keyword snapshot must contain an array");
assert.equal(keywordSnapshot.keywords.length, 78, "Unexpected compiler keyword snapshot size");

const extensionSourcePath = path.join(root, "src", "extension.js");
const extensionSource = fs.readFileSync(extensionSourcePath, "utf8");

for (const command of manifest.contributes.commands) {
    assert.ok(
        extensionSource.includes(`registerCommand("${command.command}"`),
        `Command is declared but not registered: ${command.command}`
    );
}

assert.ok(extensionSource.includes("shell: false"), "Compiler processes must not be started through a shell");

const grammarSource = fs.readFileSync(path.join(root, "syntaxes", "suru.tmLanguage.json"), "utf8");
const missingKeywords = keywordSnapshot.keywords.filter(keyword => !grammarSource.includes(keyword));
assert.deepEqual(missingKeywords, [], `Syntax grammar is missing compiler keywords: ${missingKeywords.join(", ")}`);

const syntaxCheck = spawnSync(process.execPath, ["--check", extensionSourcePath], {
    encoding: "utf8"
});
assert.equal(
    syntaxCheck.status,
    0,
    "extension.js syntax check failed:\\n" + (syntaxCheck.stdout || "") + (syntaxCheck.stderr || "")
);

console.log("SURU VS Code extension checks passed.");
console.log(`Validated ${keywordSnapshot.keywords.length} compiler keywords and ${manifest.contributes.commands.length} commands.`);
