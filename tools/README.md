# sbuild — build wrapper for ci.squadri.me

`sbuild` runs your ROM/kernel build and reports status + a log to the **ci-data**
repo that the dashboard reads. It publishes `running` at the start and
`success`/`failed` + a trimmed log at the end. No live streaming.

## Setup (one time)

```bash
# 1. clone ci-data somewhere with push access
git clone git@github.com:stormbreaker-project/ci-data.git ~/ci-data

# 2. put sbuild on your PATH
cp sbuild ~/bin/sbuild && chmod +x ~/bin/sbuild

# 3. configure (~/.sbuildrc)
cat > ~/.sbuildrc <<'EOF'
export SB_CI_DATA="$HOME/ci-data"
export SB_MAINTAINER="danascape"
export SB_LOG_LINES=4000
EOF

# needs: git, jq, GNU date (Linux build host)
```

## Use it instead of the raw build commands

```bash
sbuild billie                                  # source envsetup; breakfast billie; mka bacon
sbuild billie -t updatepackage -r StormBreakerOS
sbuild surya --kernel --cmd "./build.sh surya" # any custom build command
```

Each run appears on **ci.squadri.me** attributed to you (`SB_MAINTAINER`), with a
status badge, duration, commit, and a **Log** link.

## What it uploads

- Updates `builds.json` (one record per build; newest first, capped at 100).
- Uploads the **last `SB_LOG_LINES` lines** of the build log to `logs/<id>.log`
  (the error tail is what matters; keeps the git repo small). Your full log stays
  local.
- `downloadUrl` is left as a hook — wire your existing SourceForge/Release upload
  step into the marked spot in `sbuild` and set `DLURL`.

## Notes / things to adapt

- **Big logs:** we upload only a tail. If you want full logs, push them to a
  GitHub Release asset or a paste service and store that URL instead (git repos
  bloat fast with full ROM logs).
- **Concurrency:** `git pull --rebase --autostash` handles the common case; if
  many machines push at once you may want a retry loop.
- **Auth:** `SB_CI_DATA` must be a clone that can `git push` (SSH key or token).
- This is a **reference** — adjust the build commands, upload hook, and fields to
  match your pipeline.

## Data contract (fields sbuild writes)

`id, device, maintainer, type (rom|kernel), rom?, target, status
(queued|running|success|failed|cancelled), branch, commit, started, finished?,
durationSec?, logUrl?, downloadUrl?`
