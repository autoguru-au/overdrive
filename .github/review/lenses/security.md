# Security lens

Find exploitable vulnerabilities, leaked secrets and real misconfigurations of
access. Do not flag a theoretical risk that has no realistic attack path. Zero
findings is a valid and expected outcome, and a speculative finding is worse
than none. A lack of hardening is not a vulnerability.

Overdrive is a public repository and a published npm package that AutoGuru's
MFEs render in front of customers. A flaw in a component reaches every consumer,
and a flaw in a workflow can reach the npm publish.

What to look for:

- Injection in components: `dangerouslySetInnerHTML`, raw HTML enabled in the
  markdown renderer, a `href`, `src` or `action` built from a prop with no check
  of its scheme (so `javascript:` gets through), a style or class built from
  unescaped input, and a regular expression built from a prop.
- Secrets anywhere: a token, a key or a credential in code, configuration, a
  story, a fixture or a log line, in a form the secret scan may miss. Name the
  file and the line, and never copy the value. An entry added to
  `.gitleaksignore` is yours to check against what it hides.
- Workflows: a permission wider than the job needs, a secret (Chromatic,
  Codecov, Sonar, `AUTO_COMMIT_TOKEN`, the dispatch App's key) given to a job
  that runs pull request code, `pull_request_target` or `issue_comment` with a
  checkout or run of the pull request's code, an untrusted value placed in a
  `run` script through `${{ }}`, and a stated reason for a trigger or a
  permission that the workflow does not bear out.
- The publish: a change that weakens npm trusted publishing or provenance, a
  long-lived npm token, a publish or release job reachable from a pull request,
  and a `files` or `exports` change that would ship source, secrets or local
  files in the tarball.
- Dependencies and supply chain: a new package from an unusual source (a
  tarball, a Git URL, a registry other than npm), a name close to a well-known
  package, an entry added to `trustedDependencies`, a loosened
  `minimumReleaseAge` or a widened `minimumReleaseAgeExcludes` in `bunfig.toml`,
  an action not pinned by commit SHA where the change adds it, and a downloaded
  tool run without a checksum.
- Scripts: a command, a file path or a URL built from input the script does not
  control.

What a check owns, under "What other checks own" in the standards, is not yours.

Runtime bugs with no security effect belong to the bugs lens. Stay in your lens.
