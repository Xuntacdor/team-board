# Team kick-off — M0 starter

This folder is a local stand-in for the team's GitHub repository. It follows the Lab 01 / M0 checklist; the real repo still has to be created by the Tech lead with the team's accounts.

## M0 checklist

- [ ] Team of 4–5 formed, team name chosen.
- [ ] Problem picked and approved (Session 1 or 2).
- [ ] Roles assigned: Product/Spec, Tech lead, QA/Test, Security & DevOps, Reviewer.
- [ ] One GitHub repository created.
- [ ] All members **and the instructor** added as collaborators.
- [ ] `main` protected: pull request required before merging.
- [ ] `docs/problem-statement.md` committed and pushed.
- [ ] Repository link submitted on the LMS before Session 2.

## Tech lead commands

```bash
# from this folder, after replacing <org> and <repo>
git init -b main
git add -A
git commit -m "M0: problem statement and team setup"
gh repo create <org>/<repo> --private --source=. --remote=origin --push
```

Then, in GitHub:

1. **Settings → Collaborators** → add every member and the instructor.
2. **Settings → Branches → Add branch protection rule** for `main`:
   - Require a pull request before merging.
   - Require at least 1 approval (2 is better for a 5-person team).
   - Do not allow bypassing the rule.
3. Optional: protect against force pushes and deletion.

Verify from a terminal:

```bash
gh repo view <org>/<repo> --web
git remote -v
```

## Files

| File | Purpose |
|---|---|
| `docs/problem-statement.md` | Filled example — replace the team/product details with your own. |
| `docs/problem-statement-template.md` | Blank structure to copy for the real submission. |
