$lines = Get-Content modal-sandbox.html
Write-Output "Total lines: $($lines.Length)"
$bLine = (Select-String -Path modal-sandbox.html -Pattern 'B\) CAZUL SPECIAL DUPLEX').LineNumber
$cLine = (Select-String -Path modal-sandbox.html -Pattern 'C\) REGIMUL GENERAL').LineNumber
$endLine = (Select-String -Path modal-sandbox.html -Pattern 'CAZUL 2: DISTENSIUNE').LineNumber
Write-Output "Section B: line $bLine"
Write-Output "Section C: line $cLine"
Write-Output "Section C ends: line $endLine"
