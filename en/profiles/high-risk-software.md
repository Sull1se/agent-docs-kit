# High-risk software projects

Use this profile for software involving real user data, authentication, database migrations, device permissions, signed releases, backup restoration, production deployment or other hard-to-reverse operations.

## Recommended practices

**Core**

- Tie important conclusions to the actual version, configuration, environment and verification scope.
- Identify sources of facts and authorization, and state what remains unverified.
- Separate current operational facts from historical incidents.
- Review the safety impact and recoverability of any change to a mechanism.
- Never arbitrarily weaken tests, requirements baselines or safety gates to accommodate a failing implementation.

**Standard**

- Use a [standalone plan](../templates/records/execution-plan.md.template) to hand off unfinished phases, stop conditions and recovery entry points.
- Distinguish requirements, design, operations, verification and history in the documentation structure.
- Keep the basis and impact of important decisions.
- Classify risk by data, permissions, reversibility, reach and recovery difficulty.
- Define separate checks for database migrations, backup restoration, upgrades, rollbacks, releases and recovery.
- Keep only actual open gaps on the quality checklist.
- Make prerequisites, stop conditions and recovery paths available before high-impact operations.
- Verify actual build, signing, artifact, installation and user acceptance results separately. Avoid inferring success across phases.
- Keep private keys, passwords, tokens and sensitive personal information in controlled credential systems and out of ordinary documentation.

**Optional extensions**

- Authorization gates for production.
- Change freezes, build artifact verification and signing evidence.
- Backup restoration rehearsals.
- Independent code or configuration reviews.
- Source-driven documentation generation, staged checks, CI and release gates.
- On-device automation or real-device acceptance tools only when project risk, device conditions and user authorization allow.

Routine Updates synchronize only current conclusions, limits and status needed to resume. Focused Audits compare rules, documentation, facts and actual gates with project safeguards. Simplifying routine records must preserve formal incident and acceptance retention obligations.

## Risk assessment

Projects can define risk levels and approval requirements using these factors.

- Affected assets, including local files, personal data, user data, production services, funds or real devices.
- Privileges and exposure of secrets.
- Reversibility, recovery cost and recovery deadlines.
- Observability and ability to detect failures.
- External dependencies, release windows and business impact.

Risk levels determine verification and safeguards without granting permission to act. User authorization, project safety rules and applicable law always take precedence.

## Release evidence chain

For application or package releases, assemble this chain as needed.

```text
Requirements and version baseline
  → Source code and build configuration
    → Automated tests and static checks
      → Build artifacts
        → Signature, identity and hash verification
          → Installation or upgrade verification
            → User or production acceptance
```

At each stage, identify who performed the work, the target version and gaps in coverage. Source and configuration snapshots can be generated. Build and device acceptance results must come from actual runs or explicit user confirmation.

## Generation and gates

Before generating documentation indexes, archive indexes or configuration snapshots with scripts, define the following.

- The authoritative source and generation target.
- Markers for generated regions and limits on manual edits.
- Idempotent Sync and read-only Check behavior.
- Staged checks that read the Git index snapshot without mixing in working tree state.
- Isolated regression tests for checkers, generators and hooks. Define how and when to run each suite, especially when gates or test scripts change.
- How to stop and recover from failure.

Never automatically generate acceptance conclusions, risk decisions or user feedback that require human judgment.

## Acceptance priorities

- Requirements, code, configuration and observed behavior agree.
- Important verification results trace to a specific commit, artifact or device version.
- Migration and recovery paths have explicit verification evidence.
- Retries and changes of session or operator cannot bypass stop conditions after failure.
- Documents, checkers and automated gates never report simulations or static checks as production success.
- Preserve appropriate acceptance methods the project has already specified when adding CI, device automation or approvals.
