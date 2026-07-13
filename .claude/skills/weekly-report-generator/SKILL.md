---
name: weekly-report-generator
description: >
  Generate a structured weekly Markdown report by scanning Git commits and
  TODO changes for the current calendar week (Monday~Sunday). Trigger when
  the user mentions "周报", "weekly report", "生成周报", "本周工作总结",
  or asks to summarize recent work in report format.
compatibility:
  tools: Bash, Grep, Glob, Write
---

# Weekly Report Generator

Generate `<project-root>/周报-YYYY-MM-DD~MM-DD.md` by collecting this week's
Git activity and TODO status.

## Report template

```markdown
# 周报：<项目名> | <星期一> ~ <星期日>

## 摘要
- 本周提交：<N> 次
- 新增 TODO：<N> 个 | 完成 TODO：<N> 个
- 变更文件：<N> 个

## 本周提交记录
| 时间 | 作者 | 描述 | 文件数 |
|------|------|------|--------|

## TODO 动态
### ✅ 本周完成
### 🆕 本周新增

## 文件变更总览
| 文件 | +行 | -行 |
|------|-----|-----|

## 下周计划
<!-- 请手动填写 -->
- [ ]

## 备注
- 报告生成时间：<timestamp>
```

## Step 1: Date range

`git log --since="last Monday 00:00" --until="next Monday 00:00"` covers
the current calendar week on all platforms. Use it directly — no need to
manually compute dates with `date` commands.

## Step 2: Collect commits

```bash
cd <project-root> && git log \
  --since="last Monday 00:00" --until="next Monday 00:00" \
  --pretty=format:"%h | %ad | %an | %s" \
  --date=format:"%m-%d %H:%M" --all
```

Also get total count:
```bash
git log --since="last Monday 00:00" --until="next Monday 00:00" --oneline --all | wc -l
```

If count is 0, write "本周无提交" in the commits section.

## Step 3: Scan TODO changes

### 3a: TODOs added (+) and removed (-) this week

```bash
cd <project-root> && git log \
  --since="last Monday 00:00" --until="next Monday 00:00" \
  -p --all | grep "^[+-]\s*.*TODO\|^[+-]\s*.*FIXME\|^[+-]\s*.*HACK" | head -50
```

- Lines starting with `+` → 本周新增
- Lines starting with `-` → 本周完成

### 3b: Current outstanding TODOs

```bash
grep -rn "TODO\|FIXME\|HACK\|XXX" \
  --include="*.js" --include="*.ts" --include="*.vue" \
  --include="*.py" --include="*.md" --include="*.css" \
  --include="*.scss" --include="*.html" \
  --exclude-dir=node_modules --exclude-dir=.git \
  --exclude-dir=dist --exclude-dir=build . | head -50
```

## Step 4: File change stats

```bash
cd <project-root> && git log \
  --since="last Monday 00:00" --until="next Monday 00:00" \
  --numstat --pretty=format:"" --all | \
  awk '{added[$3]+=$1; deleted[$3]+=$2} END {for(f in added) print added[f], deleted[f], f}' | head -30
```

Exclude binary files (`*.png`, `*.jpg`, `*.lock`, `package-lock.json`).

## Step 5: Assemble

1. Gather all command outputs
2. Fill the template, replacing each `<placeholder>` with real data
3. Write to `<project-root>/周报-<monday>~<sunday>.md`
4. Report the path and a one-line summary to the user

## Edge cases

- **No git repo**: Tell the user this skill requires a git repository
- **No commits this week**: Still generate the report — commit count = 0,
  TODO section shows only current outstanding items
- **Very large output**: Cap each section at 50 entries, note truncation if
  it happened
