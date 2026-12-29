# Security Policy

## Supported versions

Security fixes are provided for the latest released version of SURU Language Support for Visual Studio Code.

## Reporting a vulnerability

Please do not report exploitable vulnerabilities in public issues.

Use GitHub's **Report a vulnerability** feature on this repository's Security tab to submit a private report. Include the affected version, impact, reproduction steps and relevant logs.

Please allow maintainers reasonable time to investigate and prepare a fix before public disclosure.

## Scope

Relevant issues include unsafe process invocation, unintended command execution, insecure handling of workspace paths, extension privilege misuse and vulnerabilities in bundled dependencies.

The extension invokes the SURU compiler as a separate process. It must not interpolate file paths into a shell command.
