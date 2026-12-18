<#
.SYNOPSIS
PowerShell runner for standalone skill repository pro-public-speaking-nerves-delivery.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/pro-public-speaking-nerves-delivery'
)

$ErrorActionPreference = 'Stop'
$SkillId = '488'
$SkillSlug = 'pro-public-speaking-nerves-delivery'
$RepoUrl = 'https://github.com/vbc-official/pro-public-speaking-nerves-delivery.git'

$RequiredInputs = @(
    @{ Field = 'Topic & Core Takeaway'; Detail = 'Subject matter and the single key idea or action the audience should leave with.' },
    @{ Field = 'Audience Profile'; Detail = 'Technical level, role, pain points, and why they care about this topic.' },
    @{ Field = 'Time Limit & Format'; Detail = 'Total slot duration (e.g., 5-min lightning, 20-min meetup, 45-min keynote + Q&A) and virtual vs. in-person.' },
    @{ Field = 'Speaking Challenges'; Detail = 'Specific concerns (fast talking, filler words, live demo risk, tough Q&A).' }
)
$Checklist = @(
    'Talk narrative outline with 1-sentence thesis and 3 pillars.',
    'Slide-by-slide storyboard with takeaway headlines.',
    'Memorized 90-second opening script and transition cues.',
    '3-stage rehearsal tracker and Q&A response cheat sheet.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structuring Engaging Talks, Rehearsals, and Q&A Handling'
            Category = 'Career, Productivity & Creator'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
