Set fso = CreateObject("Scripting.FileSystemObject")
Set shell = CreateObject("WScript.Shell")
dir = fso.GetParentFolderName(WScript.ScriptFullName)
flag = ""
If WScript.Arguments.Count > 0 Then flag = " " & WScript.Arguments(0)
shell.CurrentDirectory = dir
shell.Run "node health-seo-reporter.js" & flag, 0, True
